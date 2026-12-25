// dsh-client-ui-skin-real-madrid — client bundle (lazy-CJS factory format).
// Dual-mode Real Madrid skin, designed after the 25/26-26/27 kit family:
//   dark  (body[data-ds-dark-theme])  -> AWAY 25/26 language: 深蓝夜场 + 浅黄点缀
//   light (body w/o the attribute)    -> HOME language: 纯白 + 金滚边 + 黑三道纹
// All decorations (1902 number / crest / wordmark) are BACKGROUND layers of the
// app frame — they never sit above text or inputs.
window.__ModuleLoader__.load({ id: "dsh-client-ui-skin-real-madrid", factory: (require) => {
  var module = { exports: {} };
  var exports = module.exports;
(function () {
  'use strict';

  var DARK_B64 = "@@DARK_B64@@";
  var CREST_B64 = "@@CREST_B64@@";

  var STYLE_ID = "__skin-real-madrid-style__";
  var MARK_ID = "__skin-real-madrid-mark__";

  /* 背景装饰层：全部作为框架元素的 CSS 多层背景，位于一切内容之后 */
  function numLayer(fill, stroke) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="560" height="190">' +
      '<text x="12" y="152" font-family="Arial Black, Arial, sans-serif" font-size="148" font-style="italic" font-weight="800" letter-spacing="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3">1902</text></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") right 200px bottom 30px / 470px 160px no-repeat';
  }
  function crestLayer(opacity) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="132" height="132" xmlns:xlink="http://www.w3.org/1999/xlink">' +
      '<image xlink:href="data:image/png;base64,' + CREST_B64 + '" width="132" height="132" opacity="' + opacity + '"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") right 34px bottom 24px / 132px 132px no-repeat';
  }
  function wordmarkLayer(label, sub) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="70">' +
      '<text x="2" y="28" font-family="Georgia, \'Times New Roman\', serif" font-size="27" font-weight="bold" letter-spacing="9" fill="' + label + '">REAL MADRID</text>' +
      '<text x="4" y="58" font-family="Arial, sans-serif" font-size="13" letter-spacing="7" fill="' + sub + '">HALA MADRID \u00b7 1902</text></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") left 36px bottom 28px / 316px 62px no-repeat';
  }

  var cssRules = [
    /* ============ 暗色 · AWAY 25/26 语言（深蓝夜场 + 浅黄点缀） ============ */
    "body[data-ds-dark-theme] {",
    "  --dsw-alias-bg-base: rgba(10, 15, 28, 0.72) !important;",
    "  --dsw-alias-bg-layer-1: rgba(13, 20, 38, 0.82) !important;",
    "  --dsw-alias-bg-layer-2: #141D33 !important;",
    "  --dsw-alias-bg-layer-3: #1B2542 !important;",
    "  --dsw-alias-bg-overlay: rgba(7, 11, 22, 0.55) !important;",
    "  --dsw-alias-brand-primary: #E3C567 !important;",
    "  --dsw-alias-label-primary: #F2EEE3 !important;",
    "  --dsw-alias-label-secondary: #C9CEDF !important;",
    "  --dsw-alias-label-tertiary: #98A2BD !important;",
    "  --dsw-alias-border-l1: rgba(227, 197, 103, 0.24) !important;",
    "  --dsw-alias-border-l2: rgba(227, 197, 103, 0.45) !important;",
    "  --dsw-alias-state-business-primary: #A98BC9 !important;",
    "  --dsw-alias-state-success-primary: #5BBF85 !important;",
    "  --dsw-alias-state-warn-primary: #E8B95C !important;",
    "  --dsw-alias-state-error-primary: #E86E60 !important;",
    "  --dsw-alias-interactive-bg-hover: rgba(30, 41, 72, 0.75) !important;",
    "  --dsw-alias-interactive-bg-active: rgba(37, 50, 84, 0.85) !important;",
    "  --dsw-alias-button-primary-fill: #2A3C74 !important;",
    "  --dsw-alias-button-primary-hover: #33488C !important;",
    "  --dsw-alias-markdown-code-block: #0C1224 !important;",
    "  --dsw-alias-markdown-inline-code: rgba(30, 41, 72, 0.85) !important;",
    "  --dsw-alias-markdown-tag: #D9BC6B !important;",
    "  --dsw-alias-scrollbar-bg-l1: rgba(30, 41, 72, 0.75) !important;",
    "  --dsw-alias-scrollbar-hover-l1: rgba(43, 57, 100, 0.9) !important;",
    "  --dsw-specific-sidebar-fill: rgba(10, 15, 28, 0.5) !important;",
    "  --dsw-specific-sidebar-nav-item-active: rgba(28, 39, 74, 0.9) !important;",
    "}",
    /* ============ 亮色 · HOME 球衣语言（暖白 + 金滚边 + 黑点缀） ============ */
    "body:not([data-ds-dark-theme]) {",
    "  --dsw-alias-bg-base: rgba(252, 251, 248, 0.92) !important;",
    "  --dsw-alias-bg-layer-1: rgba(255, 255, 255, 0.94) !important;",
    "  --dsw-alias-bg-layer-2: rgba(247, 246, 242, 0.96) !important;",
    "  --dsw-alias-bg-layer-3: rgba(243, 242, 236, 0.97) !important;",
    "  --dsw-alias-bg-overlay: rgba(250, 249, 245, 0.75) !important;",
    "  --dsw-alias-brand-primary: #1A1A1C !important;",
    "  --dsw-alias-label-primary: #1A1A1C !important;",
    "  --dsw-alias-label-secondary: #454542 !important;",
    "  --dsw-alias-label-tertiary: #8C8C86 !important;",
    "  --dsw-alias-border-l1: rgba(201, 162, 39, 0.3) !important;",
    "  --dsw-alias-border-l2: rgba(201, 162, 39, 0.52) !important;",
    "  --dsw-alias-state-business-primary: #5B2D86 !important;",
    "  --dsw-alias-state-success-primary: #256B3E !important;",
    "  --dsw-alias-state-warn-primary: #9A6A15 !important;",
    "  --dsw-alias-state-error-primary: #A93028 !important;",
    "  --dsw-alias-interactive-bg-hover: rgba(26, 26, 28, 0.06) !important;",
    "  --dsw-alias-interactive-bg-active: rgba(26, 26, 28, 0.11) !important;",
    "  --dsw-alias-button-primary-fill: #1A1A1C !important;",
    "  --dsw-alias-button-primary-hover: #3A3A3E !important;",
    "  --dsw-alias-markdown-code-block: #F5F4EF !important;",
    "  --dsw-alias-markdown-inline-code: rgba(26, 26, 28, 0.06) !important;",
    "  --dsw-alias-markdown-tag: #9A7B1E !important;",
    "  --dsw-alias-scrollbar-bg-l1: rgba(26, 26, 28, 0.13) !important;",
    "  --dsw-alias-scrollbar-hover-l1: rgba(26, 26, 28, 0.25) !important;",
    "  --dsw-specific-sidebar-fill: rgba(250, 249, 246, 0.6) !important;",
    "  --dsw-specific-sidebar-nav-item-active: rgba(26, 26, 28, 0.09) !important;",
    "}",
    /* ============ 背景（框架多层背景：装饰永远在内容之后） ============ */
    /* 暗色：夜幕 → 1902 → 队徽 → 字标 → 夜场照片 */
    "body[data-ds-dark-theme] #root > div > div,",
    "body[data-ds-dark-theme] > div:first-of-type {",
    "  background:",
    '    ' + numLayer('rgba(255,255,255,0.62)', 'rgba(201,162,39,0.7)') + ',',
    '    ' + crestLayer(0.62) + ',',
    '    ' + wordmarkLayer('rgba(227,197,103,0.88)', 'rgba(201,162,39,0.75)') + ',',
    "    linear-gradient(180deg, rgba(7,11,22,0.42) 0%, rgba(7,11,22,0.58) 55%, rgba(7,11,22,0.78) 100%),",
    "    url(data:image/jpeg;base64," + DARK_B64 + ") center / cover no-repeat !important;",
    "}",
    /* 亮色：白纱 → 1902 幽影 → 淡队徽 → 字标 → 织纹 → 暖白 */
    "body:not([data-ds-dark-theme]) #root > div > div,",
    "body:not([data-ds-dark-theme]) > div:first-of-type {",
    "  background:",
    '    ' + numLayer('rgba(201,162,39,0.2)', 'rgba(201,162,39,0.38)') + ',',
    '    ' + crestLayer(0.5) + ',',
    '    ' + wordmarkLayer('rgba(26,26,28,0.62)', 'rgba(154,123,30,0.8)') + ',',
    "    linear-gradient(180deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.52) 100%),",
    "    repeating-linear-gradient(115deg, rgba(26,26,28,0.02) 0px, rgba(26,26,28,0.02) 1.5px, transparent 1.5px, transparent 15px),",
    "    linear-gradient(180deg, #FCFBF8 0%, #F4F3EE 100%) !important;",
    "}",
    /* ============ 结构层透明化（两模式通用） ============ */
    "[class*='_centerCol'], [class*='_scrollBody'], [class*='_composerSeat'] {",
    "  background: transparent !important;",
    "}",
    /* 侧栏：跟随模式半透明，让背景透出 */
    "body:not([data-ds-dark-theme]) [class*='_sidebarCol'] {",
    "  background: rgba(250, 249, 246, 0.6) !important;",
    "  box-shadow: inset -2px 0 0 rgba(201,162,39,0.45) !important;",
    "}",
    "body[data-ds-dark-theme] [class*='_sidebarCol'] {",
    "  background: rgba(10, 15, 28, 0.45) !important;",
    "}",
    /* 输入卡金色滚边（亮色专属，球衣领口滚边语言） */
    "body:not([data-ds-dark-theme]) [class*='_composerStack'] {",
    "  border: 1px solid rgba(201,162,39,0.38) !important;",
    "  box-shadow: 0 10px 36px rgba(27,42,94,0.10), 0 0 0 4px rgba(201,162,39,0.07) !important;",
    "}",
    /* ============ 皇马元素：顶部金蓝发丝线 ============ */
    "body::after {",
    "  content: '';",
    "  position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 9998;",
    "  background: linear-gradient(90deg, rgba(227,197,103,0) 0%, rgba(227,197,103,0.85) 18%, rgba(27,42,94,0.9) 50%, rgba(227,197,103,0.85) 82%, rgba(227,197,103,0) 100%);",
    "  pointer-events: none;",
    "}"
  ];

  var css = cssRules.join("\n");

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var tag = document.createElement("style");
    tag.id = STYLE_ID;
    tag.textContent = css;
    document.head.appendChild(tag);
  }

  function injectMark() {
    if (document.getElementById(MARK_ID)) return;
    // 黑色三道纹（主场球衣袖口元素）+ 金章，右上角小件（不与内容重叠）
    var stripes = document.createElement("div");
    stripes.id = MARK_ID;
    stripes.setAttribute("style", "position:fixed;top:14px;right:26px;z-index:9998;display:flex;flex-direction:column;gap:3px;pointer-events:none;opacity:0.7");
    for (var i = 0; i < 3; i++) {
      var st = document.createElement("div");
      st.setAttribute("style", "width:30px;height:3px;background:#1A1A1C;border-radius:2px");
      stripes.appendChild(st);
    }
    document.body.appendChild(stripes);
    var badge = document.createElement("div");
    badge.setAttribute("style", "position:fixed;top:46px;right:32px;z-index:9998;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%, #F3D98B, #C9A227 60%, #8A6D1F);box-shadow:0 1px 4px rgba(0,0,0,0.25), inset 0 0 0 2px rgba(255,255,255,0.55);pointer-events:none;opacity:0.85");
    document.body.appendChild(badge);
  }

  function boot() {
    injectStyle();
    injectMark();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

  // The browser-side cordis tree applies every loader row's client module as a
  // plugin too — export an empty apply so the row validates.
  exports.apply = function () {};
})();

// Lazy-CJS contract: the factory's RETURN value is the module surface.
return module.exports;
}});
