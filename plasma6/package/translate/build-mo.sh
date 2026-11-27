#!/bin/sh
# 把 translate/*.po 编译成壁纸包能读到的 .mo。
#
#   ./build-mo.sh            写到 ../contents/locale/<语言>/LC_MESSAGES/<域>.mo
#   sudo ./build-mo.sh --system   同时安装到 /usr/share/locale（System Settings 里的配置页要用）
#
# 需要 gettext 的 msgfmt。域必须和 config.qml / main.qml 里 i18nd() 的第一个参数一致。
set -eu

DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PKG=$(dirname "$DIR")
DOMAIN=plasma_wallpaper_io.github.weatherwallpaper.weather

command -v msgfmt >/dev/null 2>&1 || {
    echo "找不到 msgfmt，请先安装 gettext" >&2
    exit 1
}

for po in "$DIR"/*.po; do
    lang=$(basename "$po" .po)
    out="$PKG/contents/locale/$lang/LC_MESSAGES"
    mkdir -p "$out"
    msgfmt -c -o "$out/$DOMAIN.mo" "$po"
    echo "$lang: contents/locale/$lang/LC_MESSAGES/$DOMAIN.mo"
done

if [ "${1:-}" = "--system" ]; then
    for po in "$DIR"/*.po; do
        lang=$(basename "$po" .po)
        install -Dm644 "$PKG/contents/locale/$lang/LC_MESSAGES/$DOMAIN.mo" \
            "/usr/share/locale/$lang/LC_MESSAGES/$DOMAIN.mo"
        echo "$lang: /usr/share/locale/$lang/LC_MESSAGES/$DOMAIN.mo"
    done
fi
