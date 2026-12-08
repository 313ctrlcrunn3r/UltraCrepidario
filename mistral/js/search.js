/* ==========================================================================
   La Zona — client-side filter for the static search demo (ricerca.html)
   --------------------------------------------------------------------------
   Progressive enhancement, no framework: the page works without this file
   (it then shows the full demo list, labeled as a static demo).

   Behavior:
   - reads the `q` GET parameter (the form submits GET to ricerca.html)
   - restores the query into the input field
   - filters `.search-results .article-card` by their text content and
     image `alt` attributes
   - updates `.search-result-summary` with the result count
   ========================================================================== */

(function () {
  'use strict';

  var query = (new URLSearchParams(location.search).get('q') || '').trim();
  var input = document.getElementById('q');
  var summary = document.querySelector('.search-result-summary');
  var results = document.querySelector('.search-results');

  if (!input || !summary || !results) return;

  var cards = Array.prototype.slice.call(results.querySelectorAll('.article-card'));

  if (!query) {
    summary.textContent = 'Demo statica: tutti gli articoli d\u2019esempio (' + cards.length + ').';
    return;
  }

  input.value = query;

  var needle = query.toLowerCase();
  var matches = cards.filter(function (card) {
    var alts = Array.prototype.slice.call(card.querySelectorAll('img[alt]'))
      .map(function (img) { return img.alt; })
      .join(' ');
    return (card.textContent + ' ' + alts).toLowerCase().indexOf(needle) !== -1;
  });

  cards.forEach(function (card) {
    card.hidden = matches.indexOf(card) === -1;
  });

  summary.textContent = matches.length
    ? matches.length + (matches.length === 1 ? ' risultato' : ' risultati') +
      ' per \u00ab' + query + '\u00bb \u2014 demo statica, ordinati per data'
    : 'Nessun risultato per \u00ab' + query + '\u00bb nella demo statica.';
}());
