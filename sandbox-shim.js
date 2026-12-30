(function () {
  "use strict";
  // Safe in-memory Storage shim when running inside opaque-origin sandboxed iframes (sandbox="allow-scripts")
  try {
    void window.localStorage.length;
  } catch (_) {
    var mem = Object.create(null);
    var fake = {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[String(k)] = String(v); },
      removeItem: function (k) { delete mem[String(k)]; },
      clear: function () { mem = Object.create(null); },
      key: function (i) { return Object.keys(mem)[i] || null; },
      get length() { return Object.keys(mem).length; },
    };
    try { Object.defineProperty(window, "localStorage", { value: fake, configurable: true }); } catch (_) {}
  }

  // Safe history.pushState / replaceState wrapper for Angular Router inside opaque-origin iframes
  try {
    var origPush = history.pushState.bind(history);
    var origReplace = history.replaceState.bind(history);
    history.pushState = function () { try { return origPush.apply(history, arguments); } catch (_) {} };
    history.replaceState = function () { try { return origReplace.apply(history, arguments); } catch (_) {} };
  } catch (_) {}
})();
