'use strict';
// MiSans 优先：简体中文、繁体中文、英文、日文环境且系统装了 MiSans 时，给 <html> 加 .ww-misans，
// 页面样式（style.css / 设置窗口的 body 字体）据此换成 MiSans。韩文等没有对应字形，不换。
// 放在 <head> 里、页面样式之前执行；i18n.js 切换语言时会再调一次 WW_FONT.apply()。
(function (root) {
  const OK = /^(zh|en|ja)/i;   // zh_CN / zh_TW / en_* / ja_*
  const NAMES = ['MiSans', 'MiSans VF'];

  /// canvas 量同一段文字的宽度：和三种通用字体都不一样才算装了
  /// （document.fonts.check() 对不存在的字体也会返回 true，不能用）
  function hasFont(name) {
    try {
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) return false;
      const text = 'mmmmmmmmmmlliWWQ@#0123汉字漢字かなカナ';
      for (const base of ['monospace', 'serif', 'sans-serif']) {
        ctx.font = '72px ' + base;
        const w = ctx.measureText(text).width;
        ctx.font = '72px "' + name + '", ' + base;
        if (ctx.measureText(text).width !== w) return true;
      }
    } catch (e) { /* 没有 canvas：当没装 */ }
    return false;
  }

  function apply(tag) {
    if (typeof document === 'undefined' || !document.documentElement) return false;
    const lang = tag == null
      ? (root.__WWP_LANG || (typeof navigator !== 'undefined' ? navigator.language : ''))
      : tag;
    const on = OK.test(String(lang || '')) && NAMES.some(hasFont);
    document.documentElement.classList.toggle('ww-misans', on);
    root.__WW_MISANS = on;
    return on;
  }

  root.WW_FONT = { apply: apply, isMiSans: () => !!root.__WW_MISANS };
  apply();
})(typeof window !== 'undefined' ? window : globalThis);
