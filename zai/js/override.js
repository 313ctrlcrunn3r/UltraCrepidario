/* ==========================================================================
   La Zona Rivista — shared reading-override script
   --------------------------------------------------------------------------
   This used to be an identical inline script repeated in the <head> of every
   page: it is now a single file, loaded by every page before </head> so the
   chosen font or background applies before the first paint.

   It reads two optional URL parameters:

     ?font=Newsreader|EB Garamond|Libre Baskerville
     ?bg=#rrggbb

   and applies the choice by overriding the CSS variables of the masthead.
   No dependencies: the page also works without this file.
   ========================================================================== */

(function () {
  'use strict';

  var q = new URLSearchParams(location.search);
  var f = q.get("font");
  var b = q.get("bg");

  /* Reading font: only the faces declared in the <head> of every page */
  if (f && /^(Newsreader|EB Garamond|Libre Baskerville)$/.test(f)) {
    var s = document.createElement("style");
    s.textContent = ":root{--font-body:'" + f + "',Georgia,serif;" +
      "--font-serif:'" + f + "',Georgia,serif;" +
      "--serif:'" + f + "',Georgia,serif;" +
      "--font-display:'" + f + "',Georgia,serif;}";
    document.head.appendChild(s);
  }

  /* Paper background: six-digit hex only, no injection */
  if (b && /^#[0-9a-fA-F]{6}$/.test(b)) {
    var p = document.createElement("style");
    p.textContent = ":root{--color-bg:" + b + ";" +
      "--paper:" + b + ";--color-paper:" + b + ";--page:" + b + ";" +
      "--cream:" + b + ";--reading:" + b + ";}";
    document.head.appendChild(p);
  }
}());
