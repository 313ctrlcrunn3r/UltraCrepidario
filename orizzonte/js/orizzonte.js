/**
 * Orizzonte — accessible mobile drawer
 * Focus trap, scroll lock, Escape to close, return focus on close.
 */
(function () {
  'use strict';

  var btnOpen   = document.querySelector('[data-drawer-open]');
  var btnClose  = document.querySelector('[data-drawer-close]');
  var drawer    = document.querySelector('[data-drawer]');
  var scrim     = document.querySelector('[data-scrim]');
  var lastFocus = null;

  if (!btnOpen || !drawer) return;

  var focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function getFocusable() {
    return Array.prototype.slice.call(drawer.querySelectorAll(focusableSelector))
      .filter(function (el) {
        return el.offsetParent !== null || el === document.activeElement;
      });
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    document.documentElement.classList.add('drawer-open');
    btnOpen.setAttribute('aria-expanded', 'true');

    var focusables = getFocusable();
    if (focusables.length) focusables[0].focus();

    document.addEventListener('keydown', onKey);
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    document.documentElement.classList.remove('drawer-open');
    btnOpen.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onKey);
    if (lastFocus) lastFocus.focus();
  }

  function onKey(e) {
    if (e.key === 'Escape') {
      closeDrawer();
      return;
    }
    if (e.key !== 'Tab') return;

    var focusables = getFocusable();
    if (focusables.length === 0) return;

    var first = focusables[0];
    var last  = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  btnOpen.addEventListener('click', openDrawer);
  if (btnClose) btnClose.addEventListener('click', closeDrawer);
  if (scrim) scrim.addEventListener('click', closeDrawer);

  // Close when a nav link is activated (mobile)
  drawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });
})();
