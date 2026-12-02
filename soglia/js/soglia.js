/**
 * Soglia — Lightweight Editorial Helper
 * Handles drawer focus trap accessibility and smooth interaction enhancements.
 */

document.addEventListener('DOMContentLoaded', () => {
  const navDrawer = document.getElementById('navDrawer');

  if (navDrawer) {
    // Return focus to trigger element when drawer closes
    navDrawer.addEventListener('hidden.bs.offcanvas', () => {
      const drawerTrigger = document.querySelector('[data-bs-target="#navDrawer"]');
      if (drawerTrigger) {
        drawerTrigger.focus();
      }
    });
  }
});
