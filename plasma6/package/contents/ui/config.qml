// 天气壁纸 · Plasma 6 壁纸插件的配置页
//
// 宿主（plasma-workspace 的壁纸 KCM）按约定把 contents/config/main.xml 里的项映射成 cfg_<名字> 属性：
// 它读这里的属性保存配置，也把保存过的值写回这里。字段含义见 main.xml 和 host.js 开头的配置表。
//
// 界面文案一律用 i18nd(域, "英文原文") 取翻译：配置页由 System Settings 的进程加载，域必须显式写出，
// 和 plasma-workspace 自带的壁纸插件（plasma_wallpaper_org.kde.image）保持一致。
// 翻译源文件在 package/translate/，用 build-mo.sh 编译成 contents/locale/<语言>/LC_MESSAGES/<域>.mo。
import QtQuick
import QtQuick.Controls as QQC2
import QtQuick.Layouts
import QtQuick.Dialogs
import org.kde.kirigami as Kirigami

ColumnLayout {
    id: root

    property alias cfg_City: cityField.text
    property alias cfg_Lat: latField.text
    property alias cfg_Lon: lonField.text
    property alias cfg_UseNightTime: nightTimeCheck.checked
    property string cfg_WeatherProvider: "openmeteo"
    property alias cfg_Panel: panelCheck.checked
    property alias cfg_Show: showField.text
    property alias cfg_Hide: hideField.text
    property alias cfg_CardX: cardXSpin.value
    property alias cfg_CardY: cardYSpin.value
    property alias cfg_Backdrop: backdropField.text
    property alias cfg_Minimal: minimalCheck.checked
    property alias cfg_PlaySeconds: playSecondsSpin.value
    property alias cfg_SkyOpacity: skyOpacitySlider.value
    property alias cfg_CloudAlpha: cloudAlphaSlider.value
    property alias cfg_Fps: fpsSpin.value
    property alias cfg_Refresh: refreshSpin.value
    property alias cfg_Festive: festiveCheck.checked
    property alias cfg_Ground: groundSlider.value
    property string cfg_CardPos: "tr"
    property string cfg_Preview: ""

    property var configDialog
    property var wallpaperConfiguration   // 宿主传进来的配置表（wallpaper.configuration）
    property var parentLayout   // KCM 的 FormLayout（对齐用，见 plasma-workspace kcms/wallpaper/ui/main.qml）
    signal configurationChanged()

    spacing: Kirigami.Units.smallSpacing

    function localPath(url) {
        const s = String(url);
        return s.startsWith("file://") ? decodeURIComponent(s.substring(7)) : s;
    }
    function syncCardPos() {
        if (!cardPosCombo)
            return;
        cardPosCombo.currentIndex = Math.max(0, cardPosCombo.indexOfValue(root.cfg_CardPos));
    }
    function syncPreview() {
        if (!previewCombo)
            return;
        previewCombo.currentIndex = Math.max(0, previewCombo.indexOfValue(root.cfg_Preview));
    }
    function syncProvider() {
        if (!providerCombo)
            return;
        providerCombo.currentIndex = Math.max(0, providerCombo.indexOfValue(root.cfg_WeatherProvider));
    }
    onCfg_CardPosChanged: syncCardPos()
    onCfg_PreviewChanged: syncPreview()
    onCfg_WeatherProviderChanged: syncProvider()

    Kirigami.FormLayout {
        Layout.fillWidth: true

        QQC2.Label {
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Location")
            font.bold: true
            Kirigami.FormData.isSection: true
        }
        // 天气数据来源：Open-Meteo（全球）或中国气象局（CMA）
        QQC2.ComboBox {
            id: providerCombo
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Weather service:")
            textRole: "text"
            valueRole: "value"
            model: [
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Open-Meteo (global)"), value: "openmeteo" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "China Meteorological Administration (CMA)"), value: "cma" }
            ]
            onActivated: root.cfg_WeatherProvider = currentValue
            Component.onCompleted: root.syncProvider()
        }
        // 使用 KDE 的昼夜交替服务（KNightTime）：它的定位走 GeoIP，勾上后不用再手填城市 / 经纬度
        QQC2.CheckBox {
            id: nightTimeCheck
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                        "Use KDE's day/night service (KNightTime)")
        }
        QQC2.TextField {
            id: cityField
            visible: !nightTimeCheck.checked
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "City")
            placeholderText: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                                   "e.g. Beijing; leave empty to locate by IP")
        }
        RowLayout {
            id: coordRow
            visible: !nightTimeCheck.checked
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Coordinates")
            QQC2.TextField {
                id: latField
                Layout.fillWidth: true
                placeholderText: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                                       "Latitude, e.g. 39.90")
            }
            QQC2.TextField {
                id: lonField
                Layout.fillWidth: true
                placeholderText: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                                       "Longitude, e.g. 116.40")
            }
        }

        // 位置板块下方的横幅提示：把“定位方式 / 数据来源”说清楚，横跨整行
        Kirigami.InlineMessage {
            Kirigami.FormData.isSection: true
            visible: true
            showCloseButton: false
            type: Kirigami.MessageType.Information
            text: nightTimeCheck.checked
                  ? i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                          "Day/night follows KDE's KNightTime service. The hidden city and coordinates are still used when filled; otherwise the location is detected by IP.")
                  : providerCombo.currentValue === "cma"
                    ? i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                            "Changes take effect after you click Apply. If both city and coordinates are empty, the location is detected by IP; weather data comes from the China Meteorological Administration.")
                    : i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                            "Changes take effect after you click Apply. If both city and coordinates are empty, the location is detected by IP; weather data comes from Open-Meteo.")
        }

        QQC2.Label {
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Appearance")
            font.bold: true
            Kirigami.FormData.isSection: true
        }
        RowLayout {
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Backdrop")
            QQC2.TextField {
                id: backdropField
                Layout.fillWidth: true
                placeholderText: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                                       "Image path or URL; leave empty for none")
            }
            QQC2.Button {
                text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Choose…")
                onClicked: backdropDialog.open()
            }
            QQC2.Button {
                text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Clear")
                enabled: backdropField.text.length > 0
                onClicked: backdropField.text = ""
            }
        }
        QQC2.CheckBox {
            id: minimalCheck
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                        "Minimal mode: show only the backdrop and the card, and play a short animation when the weather changes (pick a backdrop first)")
        }
        RowLayout {
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Sky opacity")
            QQC2.Slider {
                id: skyOpacitySlider
                Layout.fillWidth: true
                from: 0.05
                to: 1
                stepSize: 0.05
            }
            QQC2.Label {
                text: Math.round(skyOpacitySlider.value * 100) + "%"
                Layout.minimumWidth: Kirigami.Units.gridUnit * 2
                horizontalAlignment: Text.AlignRight
            }
        }
        RowLayout {
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Cloud opacity")
            QQC2.Slider {
                id: cloudAlphaSlider
                Layout.fillWidth: true
                from: 0.1
                to: 1
                stepSize: 0.05
            }
            QQC2.Label {
                text: Math.round(cloudAlphaSlider.value * 100) + "%"
                Layout.minimumWidth: Kirigami.Units.gridUnit * 2
                horizontalAlignment: Text.AlignRight
            }
        }
        RowLayout {
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Bottom panel height")
            QQC2.Slider {
                id: groundSlider
                Layout.fillWidth: true
                from: 0
                to: 0.3
                stepSize: 0.005
            }
            QQC2.Label {
                text: Math.round(groundSlider.value * 1000) / 10 + "%"
                Layout.minimumWidth: Kirigami.Units.gridUnit * 2
                horizontalAlignment: Text.AlignRight
            }
        }

        QQC2.Label {
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Card")
            font.bold: true
            Kirigami.FormData.isSection: true
        }
        QQC2.CheckBox {
            id: panelCheck
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Show weather card")
        }
        QQC2.TextField {
            id: showField
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Show items")
            placeholderText: "hilo,src,aqi,feel,hum,wind,hours,days,sun,upd"
        }
        QQC2.TextField {
            id: hideField
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Hide items")
            placeholderText: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                                   "Removed from the shown items, e.g. hours")
        }
        QQC2.ComboBox {
            id: cardPosCombo
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Card position")
            textRole: "text"
            valueRole: "value"
            model: [
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Top left"), value: "tl" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Top center"), value: "tc" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Top right"), value: "tr" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Bottom left"), value: "bl" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Bottom center"), value: "bc" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Bottom right"), value: "br" }
            ]
            onActivated: root.cfg_CardPos = currentValue
            Component.onCompleted: root.syncCardPos()
        }
        RowLayout {
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Card margins")
            QQC2.SpinBox {
                id: cardXSpin
                from: -10000
                to: 10000
                editable: true
            }
            QQC2.SpinBox {
                id: cardYSpin
                from: 0
                to: 10000
                editable: true
            }
            QQC2.Label {
                text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "X / Y pixels")
                opacity: 0.7
            }
        }

        QQC2.Label {
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Other")
            font.bold: true
            Kirigami.FormData.isSection: true
        }
        QQC2.CheckBox {
            id: festiveCheck
            text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                        "Festive decorations and Easter eggs (lanterns, fireworks, snowman, meteors…)")
        }
        QQC2.SpinBox {
            id: fpsSpin
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Frame rate")
            from: 5
            to: 60
            editable: true
        }
        QQC2.SpinBox {
            id: refreshSpin
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Refresh interval (minutes)")
            from: 5
            to: 180
            editable: true
        }
        QQC2.SpinBox {
            id: playSecondsSpin
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Playback duration (seconds)")
            from: 5
            to: 3600
            editable: true
        }
        QQC2.ComboBox {
            id: previewCombo
            Kirigami.FormData.label: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Effect preview")
            textRole: "text"
            valueRole: "value"
            model: [
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Live weather"), value: "" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Clear sky"), value: "clear" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Sunrise"), value: "sunrise" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Sunset"), value: "sunset" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Night"), value: "night" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Partly cloudy"), value: "partly" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Overcast"), value: "cloudy" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Fog"), value: "fog" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Drizzle"), value: "drizzle" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Rain"), value: "rain" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Heavy rain"), value: "heavy" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Thunderstorm"), value: "thunder" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Snow"), value: "snow" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Rainbow"), value: "rainbow" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Clear sky (fast-forward a day)"), value: "clear day" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Spring Festival"), value: "cny" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Lantern Festival"), value: "lantern" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Dragon Boat Festival"), value: "dragon" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Mid-Autumn Festival"), value: "midautumn" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "National Day"), value: "national" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "New Year's Eve"), value: "newyear" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Halloween"), value: "halloween" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Christmas"), value: "xmas" },
                { text: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Easter"), value: "easter" }
            ]
            onActivated: root.cfg_Preview = currentValue
            Component.onCompleted: root.syncPreview()
        }
    }

    FileDialog {
        id: backdropDialog
        title: i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "Select backdrop")
        nameFilters: [
            i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather",
                  "Images (*.png *.jpg *.jpeg *.webp *.bmp *.svg)"),
            i18nd("plasma_wallpaper_io.github.weatherwallpaper.weather", "All files (*)")
        ]
        onAccepted: backdropField.text = root.localPath(selectedFile)
    }
}
