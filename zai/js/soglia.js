/* ==========================================================================
   La Zona Rivista — site script
   --------------------------------------------------------------------------
   Three small behaviours, each optional:
   1. Mobile menu (drawer): opening and closing of the navigation panel on
      small screens.
   2. Newsletter (footer): inline confirmation for the static preview.
   3. Search page: prefill of the field from the ?q= parameter.
   Without JavaScript the pages keep working.
   ========================================================================== */

(function () {
  'use strict';

  var DESKTOP_WIDTH = 992;   // Bootstrap lg breakpoint


  /* ------------------------------------------------------------------
     1. Mobile menu (drawer)
     ------------------------------------------------------------------ */

  var burger = document.querySelector('[data-menu-toggle]');
  var drawer = document.getElementById('menu-mobile');
  var scrim  = document.querySelector('.scrim');

  if (burger && drawer && scrim) {

    var drawerOpen = false;

    /* Elements reachable with Tab inside the panel */
    function focusables() {
      return Array.prototype.slice.call(
        drawer.querySelectorAll('a[href], button:not([disabled])')
      ).filter(function (el) {
        return el.offsetParent !== null;   // visible
      });
    }

    function openDrawer() {
      drawerOpen = true;
      drawer.classList.add('is-open');
      scrim.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('has-locked-scroll');   // locks the page behind

      var first = focusables()[0];
      if (first) { first.focus(); }
    }

    function closeDrawer(refocusBurger) {
      if (!drawerOpen) { return; }
      drawerOpen = false;
      drawer.classList.remove('is-open');
      scrim.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('has-locked-scroll');

      if (refocusBurger) { burger.focus(); }
    }

    burger.addEventListener('click', function () {
      if (drawerOpen) { closeDrawer(false); } else { openDrawer(); }
    });

    /* Closing: inner button, background scrim, menu links */
    document.querySelectorAll('[data-menu-close]').forEach(function (el) {
      el.addEventListener('click', function () { closeDrawer(true); });
    });

    document.querySelectorAll('[data-menu-link]').forEach(function (el) {
      el.addEventListener('click', function () { closeDrawer(false); });
    });

    /* Escape key: closes and returns the focus to the burger */
    document.addEventListener('keydown', function (event) {
      if (!drawerOpen) { return; }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      /* Tab trap inside the open panel */
      if (event.key === 'Tab') {
        var active = focusables();
        if (!active.length) { return; }
        var first = active[0];
        var last = active[active.length - 1];

        if (!drawer.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    /* If the screen widens while the menu is open, close it */
    window.addEventListener('resize', function () {
      if (drawerOpen && window.innerWidth >= DESKTOP_WIDTH) {
        closeDrawer(false);
      }
    });
  }


  /* ------------------------------------------------------------------
     2. Newsletter (footer)
     ------------------------------------------------------------------
     Static preview: there is no endpoint to post to, so the submit is
     intercepted and confirmed inline. In production the form posts to
     the site engine and this handler can be removed. */

  var newsletterForm = document.querySelector('[data-newsletter]');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var note = document.createElement('p');
      note.className = 'meta';
      note.textContent = 'Grazie: quando esce un numero nuovo ti arriva l\'indice.';
      newsletterForm.replaceChildren(note);
    });
  }


  /* ------------------------------------------------------------------
     3. Search page: prefill from ?q=
     ------------------------------------------------------------------
     A query written elsewhere (or re-submitted by the form, which posts
     back to the search page) lands in the field. */

  var searchInput = document.querySelector('[data-search-input]');

  if (searchInput) {
    var query = new URLSearchParams(location.search).get('q');
    if (query) { searchInput.value = query; }
  }
}());
