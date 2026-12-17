/* Keep voyage touches on the voyage, and keep the selected chart card in view. */
(() => {
  "use strict";
  const phase = () => document.body.dataset.voyage;
  const picker = document.getElementById("harbourPicker");
  const pause = document.getElementById("pauseWatch");

  // A finger placed on the water or controls can outlast the voyage. If that
  // happens, discard the browser's compatibility click on the receipt below it.
  // Attach to the originating surface: a new touch on the receipt is unaffected.
  const voyageSurfaces = "#water, #stick, #brake, #bank, #slingCast, #pauseWatch, #yardCall, #full, #sound";
  const activeTouches = new Set();
  for (const surface of document.querySelectorAll(voyageSurfaces)) {
    surface.addEventListener("touchstart", ev => {
      if (phase() === "active") {
        for (const touch of ev.changedTouches) activeTouches.add(touch.identifier);
      }
    }, {passive: true});
    surface.addEventListener("touchend", ev => {
      let wasOnVoyage = false;
      for (const touch of ev.changedTouches) {
        if (activeTouches.delete(touch.identifier)) wasOnVoyage = true;
      }
      if (wasOnVoyage && phase() !== "active" && ev.cancelable) ev.preventDefault();
    }, {passive: false});
    surface.addEventListener("touchcancel", ev => {
      for (const touch of ev.changedTouches) activeTouches.delete(touch.identifier);
    }, {passive: true});
  }

  // A second touch doesn't generate a native click, even on a real button.
  // Keep the normal primary pointer, mouse and keyboard activation as-is.
  let secondThumb = null;
  pause.addEventListener("pointerdown", ev => {
    if (ev.pointerType === "touch" && !ev.isPrimary && ev.button === 0 && secondThumb === null && phase() === "active") {
      secondThumb = ev.pointerId;
    }
  });
  const discardPause = ev => {
    if (ev.pointerId === secondThumb) secondThumb = null;
  };
  pause.addEventListener("pointercancel", discardPause);
  pause.addEventListener("lostpointercapture", discardPause);
  pause.addEventListener("pointerup", ev => {
    if (ev.pointerId !== secondThumb) return;
    secondThumb = null;
    if (phase() !== "active" || document.querySelector("dialog[open]")) return;
    if (pause.contains(document.elementFromPoint(ev.clientX, ev.clientY))) pause.click();
  });

  // The card lists can scroll horizontally inside a vertically scrolling chart.
  // Run after the selected state is painted, so both axes reveal the focused card.
  picker.addEventListener("focusin", ev => {
    const card = ev.target;
    if (!card.matches('.harbour-card[aria-checked="true"]')) return;
    requestAnimationFrame(() => {
      if (document.activeElement === card && card.getAttribute("aria-checked") === "true") {
        card.scrollIntoView({block: "nearest", inline: "nearest", behavior: "instant"});
      }
    });
  });
})();
