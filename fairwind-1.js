/* The title is a front door, not a second copy of the game state.
   The Harbour Office still owns selection and the voyage controls still
   own progress, departure, cash-out, menus and receipts. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const title = $('fairwind');
  const game = $('game');
  const harbours = $('harbourSelect');
  const picks = Array.from(title.querySelectorAll('nav button'));
  if (!game || !harbours || !title.querySelector('.fw-boat')) return;

  const inVoyage = () => document.body.hasAttribute('data-voyage');
  function updateRoute() {
    const option = harbours.selectedOptions[0];
    if (!option || option.disabled || option.hidden) return;
    const seconds = option.parentElement.dataset.meta?.split(' · ')[0];
    $('fwRoute').textContent = [option.textContent.split(' · ')[0], seconds].filter(Boolean).join(' · ');
    $('fwLaunch').querySelector('b').textContent = $('launch').textContent;
  }
  function showTitle(open, returnTo) {
    if (open) updateRoute();
    title.hidden = !open;
    game.inert = open;
    $('fwBack').hidden = open || inVoyage();
    if (returnTo) returnTo.focus({ preventScroll:true });
  }

  // A new run can also start from the keyboard or a route replay.
  // Never cover a receipt, or intercept the pause/leave confirmation.
  new MutationObserver(() => {
    if (inVoyage()) {
      const wasTitle = !title.hidden;
      showTitle(false);
      if (wasTitle) $('water').focus({preventScroll:true});
    } else {
      showTitle(true, $('fwLaunch'));
    }
  }).observe(document.body, { attributes:true, attributeFilter:['data-voyage'] });

  $('fwBack').addEventListener('click', () => showTitle(true, $('fwChart')));
  $('fwChart').addEventListener('click', () => {
    showTitle(false);
    const current = document.querySelector('.harbour-card[aria-checked="true"]');
    (current || $('launch')).focus({preventScroll:true});
  });
  $('fwLaunch').addEventListener('click', () => $('launch').click());
  for (const [from, to] of [['fwSettings','settings'], ['fwShed','shed']]) {
    $(from).addEventListener('click', () => $(to).click());
    $(to+'Dialog').addEventListener('close', () => {
      if (title.hidden) return;
      updateRoute();
      const reset = to === 'settings' && $('settingsDialog').returnValue === 'restart';
      $(reset ? 'fwLaunch' : from).focus({preventScroll:true});
    });
  }

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        inVoyage() || document.querySelector('dialog[open]')) return;
    if (title.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        showTitle(true, $('fwChart'));
      }
      return;
    }
    const delta = { ArrowUp:-1, ArrowDown:1 }[event.key];
    if (delta) {
      event.preventDefault();
      event.stopPropagation();
      const idx = picks.indexOf(document.activeElement);
      const dest = idx < 0 ? 0 : (idx+delta+picks.length)%picks.length;
      picks[dest].focus();
    }
  });
  showTitle(!inVoyage());
})();
