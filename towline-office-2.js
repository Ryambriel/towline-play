/* Towline harbour office, version 2: harbour cards and a steady title for the main menu.
 * The game script still owns harbour choice through the hidden <select id="harbourSelect">:
 * it names, locks and unlocks the options and listens for its "change" event. This file
 * mirrors that select as a group of cards and, when a card is picked, sets the select's
 * value and fires "change", exactly as choosing from the dropdown would.
 * Version 2 keeps the menu from jumping when you pick a harbour:
 *  - cards are built once and then updated in place (selected, locked, label), so the
 *    card list and its scroll position never change under the pointer;
 *  - the title stays on one line in a fixed-height box, shrinking long names to fit.
 * Cards act as a radio group: arrow keys move between open harbours.
 */
(() => {
  "use strict";
  const select = document.getElementById("harbourSelect");
  const picker = document.getElementById("harbourPicker");
  const cards = picker?.querySelector(".harbour-cards");
  const title = document.getElementById("sheetTitle");

  // ---- Title: one line, shrunk to fit its box -------------------------------------
  function fitTitle() {
    if (!title || !title.isConnected || !title.getClientRects().length) return;
    title.style.removeProperty("--t-fit");
    const avail = title.clientWidth;
    const need = title.scrollWidth;
    if (need <= avail + 1) return;
    const max = parseFloat(getComputedStyle(title).fontSize) || 48;
    title.style.setProperty("--t-fit", Math.max(max * 0.45, (max * avail) / need * 0.97).toFixed(1) + "px");
  }
  if (title) {
    new MutationObserver(fitTitle).observe(title, { childList: true, characterData: true, subtree: true });
    if ("ResizeObserver" in window) new ResizeObserver(fitTitle).observe(title);
    window.addEventListener("resize", fitTitle);
    document.fonts?.ready?.then(fitTitle);
  }

  if (!select || !cards) { fitTitle(); return; }
  picker.classList.add("has-cards");

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  function choose(value) {
    const opt = [...select.options].find(o => o.value === value);
    if (!opt || opt.disabled || opt.hidden) return false;
    if (select.value !== value) {
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    // The game may refuse (for example mid-voyage) and put the old value back.
    render(value);
    return true;
  }

  // Which cards exist depends only on the options' names, visibility and grouping.
  // When that is unchanged, update the existing cards instead of rebuilding them.
  let shape = "";
  const shapeOf = () => [...select.querySelectorAll("optgroup")].map(g =>
    (g.dataset.title || g.label) + ":" + [...g.querySelectorAll("option")].filter(o => !o.hidden).map(o => o.value).join(",")
  ).join("|");

  function build() {
    cards.replaceChildren();
    for (const group of select.querySelectorAll("optgroup")) {
      const options = [...group.querySelectorAll("option")].filter(o => !o.hidden);
      if (!options.length) continue;
      const block = el("div", "harbour-group");
      const label = el("p", "harbour-group-label", group.dataset.title || group.label);
      if (group.dataset.meta) label.append(el("span", "", group.dataset.meta));
      const list = el("div", "harbour-list");
      list.setAttribute("role", "radiogroup");
      list.setAttribute("aria-label", group.dataset.title || group.label);
      for (const opt of options) {
        const card = el("button", "harbour-card");
        card.type = "button";
        card.dataset.harbour = opt.value;
        card.setAttribute("role", "radio");
        card.append(el("strong"), el("small"));
        list.append(card);
      }
      block.append(label, list);
      cards.append(block);
    }
  }

  function render(focusValue) {
    const active = document.activeElement;
    const focused = focusValue || (cards.contains(active) && active.dataset.harbour);
    const next = shapeOf();
    if (next !== shape) { shape = next; build(); }
    for (const card of cards.querySelectorAll(".harbour-card")) {
      const opt = [...select.options].find(o => o.value === card.dataset.harbour);
      if (!opt) continue;
      const [name, ...rest] = opt.textContent.split(" · ");
      const chosen = opt.value === select.value;
      const status = opt.disabled ? (rest.join(" · ") || "Locked") : chosen ? "Selected" : "Open";
      const [strong, small] = card.children;
      if (strong.textContent !== name) strong.textContent = name;
      if (small.textContent !== status) small.textContent = status;
      card.title = opt.disabled ? name + ": " + status : "";
      card.setAttribute("aria-checked", String(chosen));
      if (opt.disabled) card.setAttribute("aria-disabled", "true");
      else card.removeAttribute("aria-disabled");
      card.tabIndex = chosen ? 0 : -1;
    }
    // Keep one card reachable by Tab even if the chosen harbour is hidden.
    if (!cards.querySelector('[tabindex="0"]')) {
      const first = cards.querySelector('.harbour-card:not([aria-disabled="true"])');
      if (first) first.tabIndex = 0;
    }
    if (focused && focused !== (cards.contains(document.activeElement) && document.activeElement.dataset.harbour)) {
      cards.querySelector(`[data-harbour="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
    }
    revealChosen();
  }

  // In a sideways card strip (phones), keep the chosen card in view without
  // scrolling the page itself.
  function revealChosen() {
    const card = cards.querySelector('.harbour-card[aria-checked="true"]');
    const list = card?.parentElement;
    if (!list || list.scrollWidth <= list.clientWidth + 1) return;
    const c = card.getBoundingClientRect();
    const l = list.getBoundingClientRect();
    const pad = 8;
    if (c.left < l.left) list.scrollLeft -= l.left - c.left + pad;
    else if (c.right > l.right) list.scrollLeft += c.right - l.right + pad;
  }

  cards.addEventListener("click", ev => {
    const card = ev.target.closest(".harbour-card");
    if (card) choose(card.dataset.harbour);
  });
  cards.addEventListener("keydown", ev => {
    const card = ev.target.closest(".harbour-card");
    if (!card) return;
    const open = [...cards.querySelectorAll('.harbour-card:not([aria-disabled="true"])')];
    const at = open.indexOf(card);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
    let next = null;
    if (step) next = open[(at + step + open.length) % open.length];
    else if (ev.key === "Home") next = open[0];
    else if (ev.key === "End") next = open[open.length - 1];
    if (!next) return;
    ev.preventDefault();
    ev.stopPropagation();
    choose(next.dataset.harbour);
  });

  // Follow the game: it renames, locks and unlocks options, and resets the value
  // when you return to the menu or restart (which also shows or hides the sheet).
  const refresh = () => { render(); fitTitle(); };
  new MutationObserver(() => render()).observe(select, { subtree: true, childList: true, characterData: true, attributes: true });
  const sheet = document.getElementById("sheet");
  if (sheet) new MutationObserver(refresh).observe(sheet, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ["data-voyage", "data-shift"] });
  select.addEventListener("change", () => queueMicrotask(() => render()));
  document.addEventListener("close", () => render(), true);
  refresh();
})();
