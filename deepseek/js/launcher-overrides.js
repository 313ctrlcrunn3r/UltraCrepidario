/* ============================================================
   La Zona — launcher contract
   Reads ?font= and ?bg= from the UltraCrepidario launcher.
   Loaded before the stylesheet to avoid a flash.
   ============================================================ */

(function () {
  "use strict";

  var root = document.documentElement;
  var params = new URLSearchParams(window.location.search);
  var font = params.get("font");
  var bg = params.get("bg");

  var allowedFonts = [
    "Source Serif 4",
    "Newsreader",
    "EB Garamond",
    "Libre Baskerville"
  ];

  if (font && allowedFonts.indexOf(font) !== -1) {
    root.style.setProperty(
      "--font-serif",
      '"' + font + '", "Iowan Old Style", Palatino, Georgia, serif'
    );
  }

  if (bg && /^#[0-9a-f]{6}$/i.test(bg)) {
    root.style.setProperty("--paper", bg);
    root.style.setProperty("--paper-soft", shift(bg, 5));
  }

  function shift(hex, percent) {
    var value = hex.replace("#", "");
    var r = parseInt(value.substring(0, 2), 16);
    var g = parseInt(value.substring(2, 4), 16);
    var b = parseInt(value.substring(4, 6), 16);
    var delta = Math.round((percent / 100) * 255);

    r = clamp(r + delta);
    g = clamp(g + delta);
    b = clamp(b + delta);

    return "#" + toHex(r) + toHex(g) + toHex(b);
  }

  function clamp(value) {
    return Math.max(0, Math.min(255, value));
  }

  function toHex(value) {
    var out = value.toString(16);
    return out.length === 1 ? "0" + out : out;
  }
})();