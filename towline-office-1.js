/* Towline harbour office, version 1: harbour cards for the main menu.
 * The game script still owns harbour choice through the hidden <select id="harbourSelect">:
 * it names, locks and unlocks the options and listens for its "change" event. This file
 * only mirrors that select as a group of cards and, when a card is picked, sets the
 * select's value and fires "change", exactly as choosing from the dropdown would.
 * Cards act as a radio group: arrow keys move between open harbours.
 */
(() => {
  "use strict";
  const select = document.getElementById("harbourSelect");
  const picker = document.getElementById("harbourPicker");
  const cards = picker?.querySelector(".harbour-cards");
  if (!select || !cards) return;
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

  function render(focusValue) {
    const focused = focusValue || (cards.contains(document.activeElement) && document.activeElement.dataset.harbour);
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
        const [name, ...rest] = opt.textContent.split(" · ");
        const chosen = opt.value === select.value;
        const card = el("button", "harbour-card");
        card.type = "button";
        card.dataset.harbour = opt.value;
        card.setAttribute("role", "radio");
        card.setAttribute("aria-checked", String(chosen));
        if (opt.disabled) card.setAttribute("aria-disabled", "true");
        card.tabIndex = chosen ? 0 : -1;
        card.append(el("strong", "", name), el("small", "", opt.disabled ? (rest.join(" · ") || "Locked") : chosen ? "Selected" : "Open"));
        list.append(card);
      }
      block.append(label, list);
      cards.append(block);
    }
    // Keep one card reachable by Tab even if the chosen harbour is hidden.
    if (!cards.querySelector('[tabindex="0"]')) {
      const first = cards.querySelector('.harbour-card:not([aria-disabled="true"])');
      if (first) first.tabIndex = 0;
    }
    if (focused) cards.querySelector(`[data-harbour="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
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
  new MutationObserver(() => render()).observe(select, { subtree: true, childList: true, characterData: true, attributes: true });
  const sheet = document.getElementById("sheet");
  if (sheet) new MutationObserver(() => render()).observe(sheet, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => render()).observe(document.body, { attributes: true, attributeFilter: ["data-voyage", "data-shift"] });
  select.addEventListener("change", () => queueMicrotask(() => render()));
  document.addEventListener("close", () => render(), true);
  render();
})();
