// 天气壁纸 · KDE Plasma 6 壁纸插件
//
// 画面直接用仓库顶层的 web/（Canvas 2D），由 Qt WebEngine（qt6-qtwebengine）合成；宿主是 host.js，
// 在文档创建时注入，提供 window.chrome.webview，负责联网取天气、发布局和底图，和 deepin 版完全一样。
// 本文件只做两件事：把 Plasma 的壁纸配置翻译成 host.js 的配置对象，以及按需暂停 / 重载页面。
import QtQuick
import QtWebEngine
import org.kde.plasma.plasmoid

WallpaperItem {
    id: root

    property bool configDirty: false   // 页面还在加载时改了配置：加载完再补一次 setConfig
    property string lastConfig: ""     // 已下发的配置签名：没变就不重复推，页面重载时清空强制重推
    // KDE 昼夜交替服务（org.kde.NightTime）：拿到的是 [正午, 清晨开始, 清晨结束, 傍晚开始, 傍晚结束]，unix 毫秒
    property var nightSchedule: []
    property var nightData: null
    property string nightCommand: ""
    property bool nightWanted: false

    // 当前壁纸配置 → host.js 的配置对象（字段见 deepin-v25/packages/weather-web/host.js 开头）
    function configObject() {
        const c = root.configuration || {};
        const nt = !!c.UseNightTime;   // 用 KDE 昼夜交替服务：日程来自 org.kde.NightTime，手填城市 / 经纬度只是隐藏
        return {
            city: c.City || "",
            lat: c.Lat || "",
            lon: c.Lon || "",
            nightTime: nt,
            nightSchedule: nt ? root.nightSchedule : [],
            provider: c.WeatherProvider === "cma" ? "cma" : "openmeteo",
            qmlHttp: true,   // 气象局接口由 QML 的 XMLHttpRequest 代取，绕开浏览器 file:// 的 CORS 限制
            panel: c.Panel,
            show: c.Show,
            hide: c.Hide,
            cardPos: c.CardPos || "tr",
            cardX: c.CardX,
            cardY: c.CardY,
            backdrop: c.Backdrop || "",
            minimal: c.Minimal,
            playSeconds: c.PlaySeconds,
            skyOpacity: c.SkyOpacity,
            cloudAlpha: c.CloudAlpha,
            fps: c.Fps,
            refresh: c.Refresh,
            festive: c.Festive,
            preview: c.Preview || "",
            lockZoom: 1,   // Plasma 的锁屏不放大壁纸，卡片不用反向缩小
            ground: c.Ground,
            lang: Qt.locale().name   // 画面里的卡片文字、地名跟着系统语言走（de_DE / ja_JP / zh_TW …）
        };
    }

    // 和 kdeplasma-addons 的 potd / tiled 壁纸同一套机制：直接绑定 root.configuration.<键>。
    // KCM 应用后 ConfigPropertyMap 会逐键发变更通知，这个绑定自动重算；不靠 onConfigurationChanged 之类不一定发的手动信号。
    readonly property var liveConfig: configObject()
    onLiveConfigChanged: { root.scheduleApply(); root.syncNightTime(); }

    // 连 org.kde.NightTime 拿昼夜日程：Subscribe 返回 (Cookie, Schedule)，
    // Schedule 是 ("dynamic", [(正午, 清晨开始, 清晨结束, 傍晚开始, 傍晚结束)])，单位毫秒。
    // 用 Plasma5Support 的 executable 引擎跑 gdbus（没有就用 busctl），没装 / 没启动时静默回退到按太阳高度算。
    function syncNightTime() {
        if (!root.configuration)
            return;
        const want = !!root.configuration.UseNightTime;
        if (want === root.nightWanted)
            return;
        root.nightWanted = want;
        if (!want) {
            if (root.nightSchedule.length) {
                root.nightSchedule = [];
                root.applyConfig();
            }
            return;
        }
        root.refreshNightTime();
    }
    function refreshNightTime() {
        // 一次性订阅：gdbus / busctl 退出后服务端会自动清掉这个订阅，所以可以定时重新问
        const cmd = "sh -c 'if command -v gdbus >/dev/null 2>&1; then gdbus call --timeout 5 --session --dest org.kde.NightTime --object-path /org/kde/NightTime/Manager --method org.kde.NightTime.Manager.Subscribe \"@a{sv} {}\"; elif command -v busctl >/dev/null 2>&1; then busctl --timeout=5 --user call org.kde.NightTime /org/kde/NightTime/Manager org.kde.NightTime.Manager Subscribe a{sv} 0; fi'";
        try {
            if (!root.nightData) {
                root.nightData = Qt.createQmlObject('import org.kde.plasma.plasma5support 2.0 as P5Support; P5Support.DataSource { engine: "executable"; interval: 0 }', root, "nightTimeSource");
                root.nightData.newData.connect(root.onNightTimeData);
            }
            if (root.nightCommand)
                root.nightData.disconnectSource(root.nightCommand);
            root.nightCommand = cmd;
            root.nightData.connectSource(cmd);
        } catch (e) {
            console.warn("Weather Wallpaper: KNightTime unavailable: " + e);
        }
    }
    function onNightTimeData(source, data) {
        if (!root.nightWanted)
            return;
        const out = String((data && data.stdout) || "");
        const nums = (out.match(/\d{12,}/g) || []).map(Number);
        if (nums.length < 5)
            return;
        // 日程里是 7 天、每天 5 个时间戳（正午、清晨开始/结束、傍晚开始/结束），取正午离现在最近的一天
        const now = Date.now();
        let best = null;
        for (let i = 0; i + 5 <= nums.length; i += 5) {
            const s = nums.slice(i, i + 5);
            if (!(s[1] <= s[2] && s[2] <= s[3] && s[3] <= s[4]))
                continue;
            if (!best || Math.abs(s[0] - now) < Math.abs(best[0] - now))
                best = s;
        }
        if (!best)
            return;
        root.nightSchedule = best;
        root.applyConfig();
    }

    // 代网页发 HTTP 请求（host.js 用 "wwp http: <id> <url>" 的 console 消息发起）。
    // 气象局的接口对 file:// 页面不带 Access-Control-Allow-Origin，浏览器 fetch 会被拦；
    // QML 的 XMLHttpRequest 没有同源限制，在 Qt 网络栈里取完再交回给页面。
    function qmlHttpGet(id, url) {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", url, true);
        xhr.setRequestHeader("Accept", "application/json");
        xhr.onreadystatechange = function() {
            if (xhr.readyState !== XMLHttpRequest.DONE)
                return;
            const body = JSON.stringify(String(xhr.responseText || ""));
            web.runJavaScript("window.__wwpHttpDone && window.__wwpHttpDone(" + id + ", " + xhr.status + ", " + body + ")");
        };
        xhr.send();
    }

    // 页面已经加载好时，把新配置推给 host.js：不重载页面，天气、动画和底图都保留
    function applyConfig() {
        if (web.loading) {
            root.configDirty = true;
            return;
        }
        root.configDirty = false;
        const json = JSON.stringify(root.configObject());
        if (json === root.lastConfig)
            return;
        root.lastConfig = json;
        web.runJavaScript("window.__wwp && window.__wwp.setConfig(" + json + ")");
    }
    function scheduleApply() {
        if (web.loading) {
            root.configDirty = true;
            return;
        }
        configTimer.restart();
    }
    function syncPause() {
        web.runJavaScript("window.__wwp && window.__wwp.pause(" + !root.visible + ")");
    }

    onVisibleChanged: root.syncPause()

    Component.onCompleted: root.syncNightTime()

    Timer {
        id: configTimer
        interval: 250
        onTriggered: root.applyConfig()
    }

    // 日程每天会变，定时重新问一次服务（会话恢复后也会继续）
    Timer {
        interval: 60 * 60 * 1000
        repeat: true
        running: root.nightWanted
        onTriggered: root.refreshNightTime()
    }

    WebEngineView {
        id: web
        anchors.fill: parent

        // 只当画面用：不接收鼠标 / 键盘，桌面右键菜单和图标操作照常
        enabled: false

        backgroundColor: "#1f2b3a"
        settings.showScrollBars: false
        settings.localContentCanAccessRemoteUrls: true   // file:// 页面联网取天气
        settings.localContentCanAccessFileUrls: true     // 读底层壁纸图片
        settings.javascriptCanOpenWindows: false

        Component.onCompleted: {
            const s = WebEngine.script()
            s.name = "wwp-host"
            s.sourceUrl = Qt.resolvedUrl("host.js")
            s.injectionPoint = WebEngineScript.DocumentCreation
            s.worldId = WebEngineScript.MainWorld
            s.runsOnSubFrames = false
            userScripts.insert(s)
            url = Qt.resolvedUrl("web/index.html") + "?wwp=" + encodeURIComponent(JSON.stringify(root.configObject()))
        }

        onLoadingChanged: if (!web.loading) {
            root.syncPause();
            root.lastConfig = "";   // 新页面必须再推一次配置：让配置页的值优先于 /etc/wwp/weather.json
            root.applyConfig();
        }

        // host.js 的日志（"wwp host: " 前缀）照原样写进 plasmashell 的日志；页面报错记成警告
        onJavaScriptConsoleMessage: (level, message, line, source) => {
            if (message.startsWith("wwp host: ")) {
                console.log(message.substring(10))
            } else if (message.startsWith("wwp http: ")) {
                // 气象局等被 CORS 拦的请求，转到 QML 侧发
                const rest = message.substring(10), sp = rest.indexOf(" ");
                if (sp > 0)
                    root.qmlHttpGet(rest.substring(0, sp), rest.substring(sp + 1));
            } else if (level === WebEngineView.ErrorMessageLevel) {
                console.warn(i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                                   "Weather Wallpaper: page error: %1 (%2:%3)",
                                   message, source.toString().split("/").pop(), line))
            }
        }

        onRenderProcessTerminated: (status, code) => {
            console.warn(i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                               "Weather Wallpaper: rendering process exited (status %1, code %2); reloading in 3 seconds",
                               status, code))
            reloadTimer.start()
        }
    }

    Timer {
        id: reloadTimer
        interval: 3000
        onTriggered: web.reload()
    }
}
