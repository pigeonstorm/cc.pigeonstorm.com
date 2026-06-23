/* KiteCC utilities — small DOM and storage helpers shared across modules. */
(function (global) {
  "use strict";

  var STORAGE_KEY = "kitecc.filters";
  var SETTINGS_KEY = "kitecc.settings";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  // Human label for a raw value, e.g. "flat-water" -> "Flat Water".
  function humanize(value) {
    return String(value)
      .split("-")
      .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); })
      .join(" ");
  }

  function loadJSON(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage unavailable; ignore */ }
  }

  function clearKey(key) {
    try { global.localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }

  global.KCUtil = {
    STORAGE_KEY: STORAGE_KEY,
    SETTINGS_KEY: SETTINGS_KEY,
    el: el,
    $: $,
    $all: $all,
    humanize: humanize,
    loadJSON: loadJSON,
    saveJSON: saveJSON,
    clearKey: clearKey
  };
})(window);
