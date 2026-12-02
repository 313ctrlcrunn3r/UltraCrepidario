/* ==========================================================================
   Soglia — script del menu mobile (drawer)
   --------------------------------------------------------------------------
   Apertura e chiusura del pannello di navigazione su schermi piccoli.
   Nient'altro: la pagina funziona anche senza JavaScript.
   ========================================================================== */

(function () {
  'use strict';

  var LARGEZZA_DESKTOP = 992;   // breakpoint lg di Bootstrap

  var burger  = document.querySelector('[data-menu-toggle]');
  var drawer  = document.getElementById('menu-mobile');
  var scrim   = document.querySelector('.scrim');

  if (!burger || !drawer || !scrim) { return; }

  var pannelloAperto = false;

  /* Elementi su cui ci si può muovere con Tab dentro il pannello */
  function elementiAttivi() {
    return Array.prototype.slice.call(
      drawer.querySelectorAll('a[href], button:not([disabled])')
    ).filter(function (el) {
      return el.offsetParent !== null;   // visibile
    });
  }

  function apriMenu() {
    pannelloAperto = true;
    drawer.classList.add('is-open');
    scrim.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-locked-scroll');   // blocca lo sfondo

    var primo = elementiAttivi()[0];
    if (primo) { primo.focus(); }
  }

  function chiudiMenu(restituisciFocoAlBurger) {
    if (!pannelloAperto) { return; }
    pannelloAperto = false;
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-locked-scroll');

    if (restituisciFocoAlBurger) { burger.focus(); }
  }

  burger.addEventListener('click', function () {
    if (pannelloAperto) { chiudiMenu(false); } else { apriMenu(); }
  });

  /* Chiusura: pulsante interno, velo di fondo, collegamenti del menu */
  document.querySelectorAll('[data-menu-close]').forEach(function (el) {
    el.addEventListener('click', function () { chiudiMenu(true); });
  });

  document.querySelectorAll('[data-menu-link]').forEach(function (el) {
    el.addEventListener('click', function () { chiudiMenu(false); });
  });

  /* Tasto Esc: chiude e riporta il foco sul pulsante */
  document.addEventListener('keydown', function (evento) {
    if (!pannelloAperto) { return; }

    if (evento.key === 'Escape') {
      evento.preventDefault();
      chiudiMenu(true);
      return;
    }

    /* Trappola del Tab dentro il pannello aperto */
    if (evento.key === 'Tab') {
      var attivi = elementiAttivi();
      if (!attivi.length) { return; }
      var primo = attivi[0];
      var ultimo = attivi[attivi.length - 1];

      if (!drawer.contains(document.activeElement)) {
        evento.preventDefault();
        primo.focus();
      } else if (evento.shiftKey && document.activeElement === primo) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primo.focus();
      }
    }
  });

  /* Se lo schermo diventa largo mentre il menu è aperto, lo si richiude */
  window.addEventListener('resize', function () {
    if (pannelloAperto && window.innerWidth >= LARGEZZA_DESKTOP) {
      chiudiMenu(false);
    }
  });
}());
