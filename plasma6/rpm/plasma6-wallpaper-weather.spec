

%global pluginid io.github.weatherwallpaper.weather
%global domain plasma_wallpaper_%{pluginid}
%global srcname weather-wallpaper

Name:           plasma6-wallpaper-weather
Version:        45.0.0
Release:        1%{?dist}
Summary:        Real-time weather animated wallpaper for KDE Plasma 6

License:        GPL-3.0-or-later
URL:            https://github.com/kegechen/WeatherWallpaper
Source0:        https://github.com/evernightvista/plasma6-wallpaper-weather/archive/refs/heads/main.zip

BuildArch:      noarch
BuildRequires:  gettext

# 纯 QML/JS 包，运行时依赖：壁纸框架 + Qt WebEngine（渲染网页版画面）+ Kirigami（配置页）。
# 用 rich dependency 兼容 Fedora / openSUSE 两套包名。
Requires:       (plasma-workspace or plasma6-workspace)
Requires:       (qt6-qtwebengine or libQt6WebEngineQuick6)
Requires:       (kf6-kirigami or kirigami6)

%description
A KDE Plasma 6 wallpaper plugin that paints a live sky and weather on the
desktop: sun, moon phase, clouds, rain, snow, lightning and a translucent
weather card, driven by the real-time weather of the configured city.

The frontend from the WeatherWallpaper project runs inside a Qt WebEngine
view (qt6-qtwebengine); a small injected JavaScript host fetches the weather
from Open-Meteo, lays out the card and posts the current conditions to the
page. The wallpaper can be layered over a user-selected background image and
offers a minimal mode that only plays a short weather animation when the
weather changes.

%prep
%autosetup -n %{srcname}-main

%build
# 插件是纯 QML/JavaScript，不需要编译；只把 po 编译成运行时用的 mo。
for po in plasma6/package/translate/*.po; do
    lang=$(basename "$po" .po)
    install -dm755 "mo/$lang/LC_MESSAGES"
    msgfmt -c -o "mo/$lang/LC_MESSAGES/%{domain}.mo" "$po"
done

%install
install -d %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/contents/config
install -d %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/contents/ui
install -pm644 plasma6/package/metadata.json \
    %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/
install -pm644 plasma6/package/contents/config/main.xml \
    %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/contents/config/
install -pm644 plasma6/package/contents/ui/main.qml \
    plasma6/package/contents/ui/config.qml \
    %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/contents/ui/
cp -a web %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/contents/ui/
install -pm644 deepin-v25/packages/weather-web/host.js \
    %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/contents/ui/host.js

# KPackage 的翻译目录（plasmashell 加载插件时用）
cp -a mo %{buildroot}%{_datadir}/plasma/wallpapers/%{pluginid}/contents/locale
# System Settings 的壁纸配置页在独立进程里加载，i18nd 只查系统 locale 目录，所以再装一份
for lang in mo/*; do
    install -Dm644 "$lang/LC_MESSAGES/%{domain}.mo" \
        %{buildroot}%{_datadir}/locale/$(basename "$lang")/LC_MESSAGES/%{domain}.mo
done

%files
%doc README.md
%{_datadir}/plasma/wallpapers/%{pluginid}
%{_datadir}/locale/*/LC_MESSAGES/%{domain}.mo

%changelog
* Fri Nov 27 2026 KairikiFedora <13278297951@sina.cn> - 45.0.0-1
- Weather provider selection (Open-Meteo / NMC), KNightTime schedule support, immediate city updates.
- New maintainer contact.

* Thu Nov 26 2026 WeatherWallpaper contributors <noreply@github.com> - 0.2.0-1
- Initial Plasma 6 wallpaper plugin package.
