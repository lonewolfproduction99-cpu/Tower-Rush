// Phones: one tap = one press. Loaded first by index.html (tools/export.sh puts it there).
// 1. After a touch, browsers may still send the imitation mouse events (mousedown / mouseup / click) a moment later.
//    GDevelop then sees the tap twice (touch + mouse), so a toggle like SOUND flips on and straight back off.
//    Mouse events within GHOST_MS of a touch are dropped before they reach the game.
// 2. A long press must not open the browser's menu, select text or show the tap highlight.
(function () {
  var GHOST_MS = 800;
  var lastTouch = -1e9;
  var now = function () { return (window.performance && performance.now) ? performance.now() : Date.now(); };
  ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(function (type) {
    window.addEventListener(type, function () { lastTouch = now(); }, { capture: true, passive: true });
  });
  ['mousedown', 'mouseup', 'click', 'dblclick'].forEach(function (type) {
    window.addEventListener(type, function (e) {
      if (now() - lastTouch < GHOST_MS) { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); window.__ghostMouseDropped = (window.__ghostMouseDropped || 0) + 1; }
    }, true);
  });
  ['contextmenu', 'selectstart', 'dragstart', 'gesturestart'].forEach(function (type) {
    window.addEventListener(type, function (e) { if (e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
  });
  var css = 'html, body, canvas { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none;' +
            ' -webkit-tap-highlight-color: rgba(0,0,0,0); touch-action: none; }';
  var add = function () { var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };
  if (document.head) add(); else document.addEventListener('DOMContentLoaded', add);
})();
