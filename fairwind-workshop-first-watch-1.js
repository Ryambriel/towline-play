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
  // The receipt has its own summary. Only the chart-picker heading follows
  // the selected map, including single voyages previously labelled Towline.
  function syncDestination(){
    if (inVoyage() || $('harbourPicker').hidden || $('sheet').hidden) return;
    const destination = window.Towline?.MAPS?.[harbours.value]?.name;
    if (destination && $('sheetTitle').textContent !== destination) $('sheetTitle').textContent = destination;
  }
  new MutationObserver(syncDestination).observe($('sheet'), {
    childList:true, attributes:true, attributeFilter:['hidden'], subtree:true
  });
  harbours.addEventListener('change',syncDestination);
  const notice = document.createElement('div');
  notice.id = 'fwSettlement';
  notice.setAttribute('role','status');
  title.querySelector('nav').append(notice);
  let clearNotice;
  let returnToHarbours = false;
  function showTitle(open, returnTo) {
    if (!open) notice.textContent = '';
    if (!open) syncDestination();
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
    } else if (returnToHarbours) {
      returnToHarbours = false;
      showHarbours();
    } else {
      showTitle(true, $('fwLaunch'));
      const message = $('status').textContent.trim();
      if (/^(Cashed out |Shift ended\. Purse: )/.test(message)) {
        notice.textContent = message;
        clearTimeout(clearNotice);
        // A player leaving a timed shift goes straight to the title. Keep a new
        // chart on that settlement until their next action, just like a receipt.
        if (!/New maps? unlocked:/.test(message)) {
          clearNotice = setTimeout(() => { notice.textContent = ''; }, 5000);
        }
      }
    }
  }).observe(document.body, { attributes:true, attributeFilter:['data-voyage'] });

  $('fwBack').addEventListener('click', () => showTitle(true, $('fwChart')));
  function showHarbours() {
    showTitle(false);
    const current = document.querySelector('.harbour-card[aria-checked="true"]');
    (current || $('launch')).focus();
  }
  $('fwChart').addEventListener('click', showHarbours);
  $('receiptHarbours').addEventListener('click', () => {
    if (document.body.dataset.voyage !== 'result') return;
    // Use the existing receipt exit to reset voyage UI without touching the save.
    returnToHarbours = true;
    $('backHarbour').click();
    if (inVoyage()) returnToHarbours = false;
  });
  $('fwLaunch').addEventListener('click', () => $('launch').click());
  // All routes enter the same live shed. A shortcut bypasses the shed on
  // return, but not on entry: the game validates purchases against the shed.
  const shed = $('shedDialog');
  // Keep Skills beside the launch controls when the gear rack falls
  // below the fold. Move the same trigger, preserving its focus target.
  const narrow = matchMedia("(max-width:1100px), (max-height: 766px)");
  function dockSkills() {
    const button = $('officeSkills');
    if (narrow.matches) $('settings').before(button);
    else document.querySelector('.slip-top').append(button);
  }
  dockSkills();
  narrow.addEventListener('change',dockSkills);
  let shortcut = null;
  for (const trigger of [$('fwSkills'), $('officeSkills')]) {
    trigger.hidden = $('openSkills').hidden;
    trigger.addEventListener('click', () => {
      if (inVoyage() || shed.open) return;
      shortcut = trigger;
      $('shed').click();
      if (!shed.open) { shortcut = null; return; }
      shed.dataset.bypass = 'true';
      $('openSkills').click();
    });
  }
  for (const trigger of document.querySelectorAll('[data-inspect]')) {
    trigger.addEventListener('click', () => {
      if (inVoyage() || shed.open) return;
      shortcut = trigger;
      $('shed').click();
      if (!shed.open) { shortcut = null; return; }
      const item = shed.querySelector('[data-kit="'+trigger.dataset.inspect+'"]');
      item.closest('li').classList.add('is-target');
      item.focus();
      item.scrollIntoView({ block:'center' });
    });
  }
  shed.addEventListener('close', () => {
    delete shed.dataset.bypass;
    shed.querySelector('.is-target')?.classList.remove('is-target');
    if (shortcut) {
      shortcut.focus({ preventScroll:true });
      shortcut = null;
    }
  });
  for (const [from, to] of [['fwSettings','settings'], ['fwShed','shed']]) {
    $(from).addEventListener('click', () => $(to).click());
    $(to+'Dialog').addEventListener('close', () => {
      if (title.hidden) return;
      updateRoute();
      if (to === 'shed' && document.activeElement === $('fwSkills')) return;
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
