/* ==========================================================================
   La Zona Rivista — override condiviso della presentazione
   --------------------------------------------------------------------------
   Prima era uno script inline ripetuto identico nel <head> di ogni pagina:
   ora è un unico file, richiamato da tutte le pagine prima del </head>
   così il font o il fondo scelto sono applicati prima della prima
   pittura della pagina.

   Legge due parametri facoltativi nell'URL:

     ?font=Newsreader|EB Garamond|Libre Baskerville
     ?bg=#rrggbb

   e applica la scelta sovrascrivendo le variabili CSS della testata.
   Niente dipendenze: la pagina funziona anche senza questo file.
   ========================================================================== */

(function () {
  'use strict';

  var q = new URLSearchParams(location.search);
  var f = q.get("font");
  var b = q.get("bg");

  /* Font di lettura: solo i caratteri dichiarati nel <head> di ogni pagina */
  if (f && /^(Newsreader|EB Garamond|Libre Baskerville)$/.test(f)) {
    var s = document.createElement("style");
    s.textContent = ":root{--font-body:'" + f + "',Georgia,serif;" +
      "--font-serif:'" + f + "',Georgia,serif;" +
      "--serif:'" + f + "',Georgia,serif;" +
      "--font-display:'" + f + "',Georgia,serif;}";
    document.head.appendChild(s);
  }

  /* Fondo carta: solo esadecimale a sei cifre, niente iniezioni */
  if (b && /^#[0-9a-fA-F]{6}$/.test(b)) {
    var p = document.createElement("style");
    p.textContent = ":root{--color-bg:" + b + ";" +
      "--paper:" + b + ";--color-paper:" + b + ";--page:" + b + ";" +
      "--cream:" + b + ";--reading:" + b + ";}";
    document.head.appendChild(p);
  }
}());
