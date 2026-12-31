/* First Watch coaches one normal Gale Point voyage. It observes the live tow:
   no second simulation, altered cargo prices, tutorial money, or map unlocks. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const GOAL = 5,
    KEY = "towline-first-watch-v1";
  let record = "";
  try {
    record = localStorage.getItem(KEY) || "";
  } catch {}
  function remember(value) {
    record = value;
    try {
      value ? localStorage.setItem(KEY, value) : localStorage.removeItem(KEY);
    } catch {}
  }
  const el = (tag, name, text) => {
    const item = document.createElement(tag);
    if (name) item.className = name;
    if (text) item.textContent = text;
    return item;
  };
  const action = (text, callback, name) => {
    const b = el("button", name, text);
    b.type = "button";
    b.addEventListener("click", callback);
    return b;
  };
  const touch = () => matchMedia("(pointer: coarse)").matches;
  const hasGameProgress = (p) =>
    p.best ||
    p.reachBest ||
    p.railBest ||
    p.purse ||
    p.owned?.length ||
    p.contracts?.length ||
    Object.keys(p.skills || {}).length ||
    Object.values(p.harbourBest || {}).some(Boolean) ||
    Object.values(p.surveyBest || {}).some(Boolean);
  const strip = el("div", "watch-lesson");
  strip.id = "firstWatchLesson";
  strip.hidden = true;
  const eyebrow = el("small");
  const message = el("p");
  message.setAttribute("role", "status");
  message.setAttribute("aria-live", "polite");
  message.setAttribute("aria-atomic", "true");
  strip.append(eyebrow, message);
  const mark = el("div", "watch-marker");
  mark.id = "firstWatchMark";
  mark.hidden = true;
  mark.setAttribute("aria-hidden", "true");
  mark.append(el("i"), el("b"));
  const chart = $("water").closest(".chart");
  chart.append(strip, mark);
  const lessonExit = action(
    "Stop tutorial",
    () => {
      stop("skipped");
      if ($("watchDialog").open) $("resumeWatch").focus();
    },
    "quiet watch-skip",
  );
  lessonExit.hidden = true;
  $("watchMain").querySelector(".watch-actions").append(lessonExit);

  let inVoyage = false,
    reachedFive = false,
    firstHook = false,
    forceNext = false;
  let tour = "",
    afterRun = "",
    lessonId = "",
    activeCue = null,
    nextAction = null;
  const note = el("aside", "watch-tour");
  note.id = "firstWatchTour";
  note.hidden = true;
  note.setAttribute("aria-label", "First Watch tutorial");
  const noteBody = el("div"),
    noteIndex = el("small"),
    noteWords = el("p");
  noteBody.append(noteIndex, noteWords);
  const noteAction = action("", () => nextAction?.(), "watch-tour-next");
  const dismiss = action("Skip tour", () => stop("skipped"), "watch-tour-skip");
  note.append(noteBody, noteAction, dismiss);
  function stop(value) {
    inVoyage = false;
    tour = "";
    afterRun = "";
    forceNext = false;
    if (value) remember(value);
    hideWater();
    hideNote();
  }
  function hideWater() {
    strip.hidden = true;
    mark.hidden = true;
    lessonExit.hidden = true;
    delete document.body.dataset.firstWatch;
    lessonId = "";
  }
  function clearCue() {
    if (activeCue) {
      activeCue.removeAttribute("data-watch-cue");
      if (activeCue.id === "fwChart") activeCue.removeAttribute("aria-description");
    }
    activeCue = null;
  }
  function pointAt(item) {
    if (item === activeCue) return;
    clearCue();
    if (item) {
      item.setAttribute("data-watch-cue", "");
      if (item.id === "fwChart")
        item.setAttribute("aria-description", "Open Harbours to continue the First Watch tour.");
    }
    activeCue = item;
  }
  function hideNote() {
    clearCue();
    note.hidden = true;
    nextAction = null;
  }
  function teach(id, step, copy) {
    if (id === lessonId) return;
    eyebrow.textContent = step;
    message.textContent = copy;
    strip.dataset.step = id;
    lessonId = id;
  }
  function markTarget(target, text, x, y, w, h) {
    if (!target || !w || !h) {
      mark.hidden = true;
      return;
    }
    const tx = (target.x - x) / w,
      ty = (target.y - y) / h;
    const px = Math.max(0.1, Math.min(0.9, tx)),
      py = Math.max(0.23, Math.min(0.77, ty));
    const clamped = Math.abs(tx - px) > 0.001 || Math.abs(ty - py) > 0.001;
    mark.hidden = false;
    mark.dataset.edge = clamped ? "true" : "false";
    mark.style.left = (100 * px).toFixed(2) + "%";
    mark.style.top = (100 * py).toFixed(2) + "%";
    if (clamped) mark.style.setProperty("--bearing", Math.atan2((ty - py) * h, (tx - px) * w) + "rad");
    if (mark.lastChild.textContent !== text) mark.lastChild.textContent = text;
  }
  function begin(run, p, oldHelm) {
    inVoyage =
      run.map.id === "gale" &&
      (forceNext || record === "sailing" || (!record && !oldHelm && !hasGameProgress(p)));
    forceNext = false;
    reachedFive = false;
    firstHook = false;
    afterRun = "";
    tour = "";
    hideNote();
    hideWater();
    if (!inVoyage) return;
    remember("sailing");
    strip.hidden = false;
    lessonExit.hidden = false;
    document.body.dataset.firstWatch = "sailing";
  }
  function update(run, dock, x, y, w, h) {
    if (run.phase !== "run") {
      strip.hidden = true;
      mark.hidden = true;
      clearCue();
      return;
    }
    const count = run.cargo.length;
    if (count < GOAL) pointAt(null);
    reachedFive = count >= GOAL;
    if (count) firstHook = true;
    if (!count) {
      teach(
        firstHook ? "re-hook" : "hook",
        "FIRST WATCH  /  1 OF 3",
        (touch()
          ? "Drag the pad or hold the water to steer."
          : "Steer with WASD, arrows, or by holding the water.") + " Sail beside the marked crate to hook it.",
      );
      const target =
        run.floats.find((f) => f.id === 0) || run.floats.find((f) => f.kind === "crate") || run.floats[0];
      markTarget(target, "HOOK", x, y, w, h);
      pointAt(null);
      return;
    }
    if (!reachedFive) {
      teach(
        "collect-" + count,
        "FIRST WATCH  /  2 OF 3",
        count === 1
          ? "One aboard! Pick your own route and tow five pieces in all."
          : count + " aboard. Find " + (GOAL - count) + " more. Leave room for your tow around rocks.",
      );
      mark.hidden = true;
      pointAt(null);
      return;
    }

    const home = run.map.docks[0];
    if (dock.ready) {
      teach(
        "bank",
        "FIRST WATCH  /  3 OF 3",
        touch()
          ? "You're inside West Dock. Tap the gold Bank button to sell your tow."
          : "You're inside West Dock. Press E or click the gold Bank button to sell your tow.",
      );
      mark.hidden = true;
      pointAt($("bank"));
    } else {
      teach(
        "return-" + count,
        "FIRST WATCH  /  3 OF 3",
        (count === GOAL ? "Five aboard! " : count > GOAL ? count + " aboard! " : "") +
          "Head back to the dashed ring at West Dock. Take a wide turn.",
      );
      markTarget(home, "WEST DOCK", x, y, w, h);
      pointAt(null);
    }
  }
  function receipt(run) {
    if (!inVoyage) return;
    inVoyage = false;
    hideWater();
    clearCue();
    afterRun = run.reason !== "bank" ? "retry" : run.credited && run.cashCount >= GOAL ? "paid" : "short";
    tour = "receipt";
    if (afterRun === "paid") remember("tour"); // Refresh won't repeat the five-crate leg.
    sync();
  }
  function show(host, key, line, copy, label, next, cue, after) {
    if (!host) return;
    if (after) {
      if (host.nextElementSibling !== note) host.after(note);
    } else if (note.parentElement !== host) host.append(note);
    note.hidden = false;
    note.dataset.step = key;
    noteIndex.textContent = line;
    noteWords.textContent = copy;
    noteAction.textContent = label;
    nextAction = next;
    pointAt(cue);
  }
  function goHarbours() {
    if (document.body.dataset.voyage === "result") $("receiptHarbours").click();
    else if (!$("fairwind").hidden) $("fwChart").click();
    sync();
  }
  function visitShed() {
    const tree = document.querySelector(".tl-tree[open]");
    const openShed = () => {
      if (!$("shedDialog").open && !document.body.dataset.voyage) $("shed").click();
      sync();
    };
    if (!tree) return openShed();
    tree.addEventListener("close", openShed, { once: true });
    tree.querySelector(".tl-tree-back").click();
  }
  function finishTour() {
    const host = note.closest("dialog");
    stop("complete");
    if (host?.open) $("closeShed").focus({ preventScroll: true });
  }
  function sync() {
    if (inVoyage || !tour) {
      if (!inVoyage) hideNote();
      return;
    }
    const phase = document.body.dataset.voyage,
      tree = document.querySelector(".tl-tree[open]");
    const shed = $("shedDialog"),
      title = $("fairwind");
    if (phase === "active" || phase === "landing" || $("settingsDialog").open) {
      hideNote();
      return;
    }
    if (tree) {
      tour = "paths";
      const fit = tree.querySelector(".tl-fit"),
        chosen = fit && !fit.hidden && fit.getAttribute("aria-disabled") === "true";
      const text = chosen
        ? fit.dataset.path +
          " is fitted. Switch free, even from Pause. The change applies next voyage and you keep every rank."
        : "Browse Pilotage, Heavy Haul or Deckwork, then fit the path you want. One works at a time; Shared Basics always work.";
      show(
        tree.querySelector(".tl-fittings"),
        "paths",
        "ASHORE  /  2 OF 3 · SKILL TREE",
        text,
        "Visit boat shed →",
        visitShed,
        fit && !fit.hidden && !chosen ? fit : tree.querySelector(".tl-tree-switches"),
        true,
      );
      return;
    }
    if (shed.open) {
      tour = "shed";
      show(
        $("shedCopy"),
        "shed",
        "ASHORE  /  3 OF 3 · BOAT SHED",
        "Buy gear with your tow money, then fit one setup. Open Achievements to see what your best runs earned. Your next voyage is yours.",
        "Finish tour",
        finishTour,
        $("marksSummary"),
        true,
      );
      return;
    }
    if (phase === "result") {
      const retry = afterRun === "retry";
      show(
        $("sheetTitle"),
        "receipt",
        "FIRST WATCH  /  VOYAGE LOG",
        retry
          ? "That voyage is over. Cast off again to try the five-piece tow, or take a look around the harbour."
          : afterRun === "short"
            ? "That tow is paid. Cast off again to try for five, or head ashore to see your maps and upgrades."
            : "You landed at least five pieces! Your receipt shows what you earned. Next stop: the harbour charts.",
        "Tour the harbours →",
        goHarbours,
        $("receiptHarbours"),
        true,
      );
      return;
    }
    if (!title.hidden) {
      // A resumed tour needs a signpost, not a sixth item below the fold.
      hideNote();
      pointAt($("fwChart"));
      return;
    }
    if (!$("harbourPicker").hidden && !$("sheet").hidden) {
      tour = "ports";
      show(
        $("harbourHeading"),
        "ports",
        "ASHORE  /  1 OF 3 · HARBOURS",
        "Pick a chart to change maps. Single voyages end when you bank. On a 90-second shift you can unload and head out again. Locked charts list their requirements.",
        "See skill tree →",
        () => $("officeSkills").click(),
        $("officeSkills"),
        true,
      );
    } else hideNote();
  }
  function replay() {
    const settings = $("settingsDialog");
    settings.addEventListener(
      "close",
      () => {
        const receiptOpen = document.body.dataset.voyage === "result";
        if (receiptOpen) $("receiptHarbours").click();
        requestAnimationFrame(() => {
          if (document.body.dataset.voyage) return;
          const select = $("harbourSelect");
          if (select.value !== "gale") {
            select.value = "gale";
            select.dispatchEvent(new Event("change", { bubbles: true }));
          }
          if (select.value !== "gale") return;
          forceNext = true;
          $("launch").click();
        });
      },
      { once: true },
    );
    settings.close("tutorial");
  }
  $("replayFirstWatch").addEventListener("click", replay);
  $("settingsDialog").addEventListener("close", () => {
    if ($("settingsDialog").returnValue === "restart") {
      stop();
      remember("");
    }
  });
  // Watch only actual navigation and native dialog state, not game text or scores.
  let scheduled = false;
  const queueSync = () => {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      sync();
    });
  };
  new MutationObserver(() => {
    if (inVoyage && !document.body.dataset.voyage) {
      inVoyage = false;
      hideWater();
      clearCue();
    }
    queueSync();
  }).observe(document.body, { attributes: true, attributeFilter: ["data-voyage"] });
  new MutationObserver(queueSync).observe($("fairwind"), { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(queueSync).observe(document.body, {
    attributes: true,
    subtree: true,
    attributeFilter: ["open"],
  });
  document.addEventListener("click", (ev) => {
    if (tour && ev.target.closest?.(".tl-fit,.tl-tree-switches,#receiptHarbours,#fwChart")) queueSync();
  });
  // Reloading a completed voyage can resume the tour from the normal main menu.
  if (record === "tour") {
    tour = "ports";
    queueSync();
  }
  window.TowlineFirstWatch = {
    begin,
    update,
    receipt,
    get sailing() {
      return inVoyage;
    },
    get collecting() {
      return inVoyage && !reachedFive;
    },
  };
})();
