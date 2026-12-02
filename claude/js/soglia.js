// Menu mobile: usa l'elemento nativo <dialog> (focus trap, Esc e sfondo inerte gratuiti).
(() => {
  const drawer = document.getElementById('drawer');
  const open = document.querySelector('[data-drawer-open]');
  if (!drawer || !open || !drawer.showModal) return;
  open.addEventListener('click', () => { drawer.showModal(); open.setAttribute('aria-expanded', 'true'); });
  drawer.addEventListener('click', (e) => {
    // clic sullo sfondo, sul pulsante Chiudi o su un link
    if (e.target === drawer || e.target.closest('[data-drawer-close], a')) drawer.close();
  });
  drawer.addEventListener('close', () => open.setAttribute('aria-expanded', 'false'));
  matchMedia('(min-width: 992px)').addEventListener('change', (m) => { if (m.matches) drawer.close(); });
})();
