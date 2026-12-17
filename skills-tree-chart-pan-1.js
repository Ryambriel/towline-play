/* Towline rigging chart, version 3.
 * The skill tree reads left to right like a sea chart: each path starts at the
 * shared basics on the left and runs out to its deepest fittings on the right.
 * Version 3 lays the chart out again when the window crosses the phone breakpoint
 * while the chart is open (a phone turned to landscape no longer overlaps skills),
 * and the "Trained" message reads the skill's real state instead of always "active".
 * Uses skills-tree-chart-2.css unchanged.
 * Same public API as skills-tree-rigging-chart-1.js (window.TowlineSkillTree.create),
 * so play.js does not change. No game rules live here: rows, prices and purchases
 * all come from the engine through getRows, getBalance and buy.
 */
!function (root) {
  "use strict";

  const money = v => "$" + Number(v || 0).toLocaleString("en-US");
  const roman = v => ["–", "I", "II", "III", "IV", "V"][v] || String(v);

  // Line icons, 24x24, one stroke. Unknown ids fall back to a plus.
  const ICONS = {
    brake: "M4 15h13l3-7M7 15v3m7-3v3M6 11l9-5m-2 0h4v4",
    snub: "M6 6h12M6 18h12M8 6v12m8-12v12M8 9l8 2m-8 1 8 2m-8 1 8 2",
    helm: "M3 17h9l4-5 4 2-4 5H5M15 12V5l4 1-4 3",
    pilot: "M12 12C8 10 8 5 10 3c4 0 5 7 2 9Zm0 0c4-2 8 0 9 3-1 4-8 2-9-3Zm0 0c0 5-4 8-7 7-3-3 2-7 7-7Z",
    hook: "M9 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm2 2v8c0 5 7 6 9 1l1-5-4 3",
    clutch: "M3 8h6v8H3m18-8h-6v8h6M9 10h6m-6 4h6M4 5v14m16-14v14",
    rack: "M3 17h18M5 17l1 3h12l2-3M4 16V9h7v7m2 0V9h7v7M6 12h3m6 0h3",
    bond: "M6 3h10l3 3v14H6ZM9 8h6m-6 3h4m0 4 2 2 4-5",
    fender: "M9 4h6l1 4 2 3v6l-3 3H9l-3-3v-6l2-3Zm-3 8h12m-12 3h12",
    screw: "M12 4v16m-3-12 3-4 3 4M5 10l-2 2 2 2m14-4 2 2-2 2M3 12h18",
    recovery: "M9 8a4 4 0 1 1 0 8H6a3 3 0 0 1 0-6h2m13 3-3 3-3-3m3 3v-6",
    chalk: "M4 6v12m16-12v12M4 8h16M4 16h16m-8-6v4m-2-2h4",
    manifest: "M5 3h11l3 4v14H5Zm3 6h2m3 0h3m-8 4h2m3 0h3m-8 4h2m3 0h3",
    berth: "M3 17h18M5 13l2 3h10l4-5h-7L9 8H6v5m12-8v4m-2-2 2 2 2-2",
    backhaul: "M3 8h16m-3-3 3 3-3 3M21 16H5m3-3-3 3 3 3",
    hawser: "M3 7h4l10 10h4M3 17h4L17 7h4M7 9v6m10-6v6",
    slack: "M3 6h4c4 0 1 10 5 10h2c4 0 1-10 5-10h2M9 20h6",
    feather: "M5 18 16 7m-4 12 5-5c3-3 2-7 2-10-4 0-8 2-9 5l-1 4m-3 5h5",
    pansling: "M3 19h18M5 15h14M6 6h4v6H6Zm8 2h4v4h-4ZM3 5l2 10M21 5l-2 10",
    hip: "M3 9h10l3 4-3 4H3l-1-4Zm3-5h9l3 3-2 2M5 8l4 4m4-4-3 4",
    leads: "M3 18l4-5 3 3m2-6 3-4 3 2m-3 9 4-4 2 2M6 8v1m4 2v1",
    laybuoy: "M9 18h7l-2-5h-3Zm3-5V3l7 3-7 3M3 20l3-1 3 1m7 0 3-1 2 1",
    almanac: "M3 18c2-6 5-9 10-10m3-1 3-1-1 3M4 16l5 3m-4-6 6 3m4-3 5 2m-3-4 4 1",
    rollershoe: "M4 6v12m1-9h4m-4 6h4m3-10 5 10 2 3 2-1m-5-5 3-1m-7-3 3-1",
    quantpole: "M3 21 18 3m-1 18L5 4m11 3 3-4 2 2-3 3M3 17l4 4",
    beamscull: "M7 13l5 8 5-8-5-10ZM2 12h6m-4-2-2 2 2 2m18-2h-6m4-2 2 2-2 2",
    sluicekey: "M4 5h4v14H4m16-14h-4v14h4M8 9h8m-8 6h8m-4-9v12",
    lugrig: "M4 19h14l3-3H5ZM11 4v12m-5-2 5-10 8 3-3 7H6m5-10 5 10",
    rockstrop: "M4 16l3-7 6-3 5 4 2 7H4Zm0-4c-2-6 6-9 10-8m2 1 3 1-1-3M8 19l-2 2m11-2 2 2",
    ferrybridle: "M3 18 21 7M4 19v-6m15-4V3m0 1 3 2-3 1M8 13l4 2 4-2-4-2-4 2Zm4-2 2-5",
    checkguy: "M3 17h8l3-3H5ZM9 14l7-7m-2 1 4-3m-1 3 2-1m-2-3 1-2m-4 2 1-2M18 10l3 4",
    buoyturn: "M4 15l5 3 4-3-3-2-6 2Zm6-2 4-6m1-3v6m-3-4h7m-1 8a6 6 0 0 1-3 5m1-3-1 3 3-1",
    pilotladder: "M2 16l6 2 3-3H4Zm13-8 5 1 2-3-5-1-2 3Zm-5 7 6-8m-3 9 6-8m-7 5 3 2m-1-5 3 2",
    sweepoar: "M3 17h13l4-5h-6l-2-3H6l-3 8Zm5-7L18 3m-2 1 3-2 2 2-3 3",
    soundlead: "M6 4c4-3 6 1 4 4l-2 4-2 6h5l-2-6M14 7h6m-6 4h4m-4 4h6m-6 4h4",
    block: "M4 7h6l3-3 5 5-3 4v4m-10-3 3-2 2-4m5 7 4 5m-8-8a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
    backwind: "M5 16a7 7 0 1 1 12 1m-4-1 5 2 2-5M9 9l3 4 3-4",
    quarter: "M5 6h10l4 3-4 3H5ZM5 9c-5 5 1 12 7 10m1-3 4 2-3 4",
    sternway: "M19 7H7l4-4M7 7l4 4m7 6H5l4-4m-4 4 4 4",
    kedge: "M3 6h8m-7 4h6m-4-6v8m4-8v8m-2 0v4q0 4 4 4h3q4 0 4-4v-4m-3 3 3-3 3 3",
    chafe: "M2 17c3-5 5-6 8-4s4 1 6-2m-9 1 1 4m3-4 1 3m3-8 3-4 3 5m-3 1v1",
    sorting: "M3 5h18M6 5v11q1 3 3 0v-2m4-9v8q1 3 3 0v-2m3-6v5m-5 10h7m-3-3 3 3-3 3",
    cooper: "M3 16h18m-16 0v5m14-5v5M5 14l5-6 3 2-4 4m2-8 2-2 5 4-2 2Zm3 8h5",
    grapnel: "M3 19C4 11 10 9 15 8m0 0 5 2-1-5m-4 3 2 6 4-3",
    cradle: "M3 12h18l-2 6H6Zm3 5v2h6v-5H6Zm4-3 1-2 1 2m2 2h4",
    drumline: "M3 12h4m10 0h4M8 7v10m8-10v10m-6-9 4 2m-4 0 4 2m-4 0 4 2m-4 0 4 2",
    keeper: "M12 3v7m-3-5h6m-3 5v4a4 4 0 0 0 8 0v-2m-3 1v-3h4",
    tongs: "M5 3l14 18M19 3 5 21m3-14-3 3m11-3 3 3m-7 0v6",
    shunt: "M3 8h5c3 0 5 8 8 8h5m-3-3 3 3-3 3M3 16h5m3-4c2-4 4-4 5-4h5m-3-3 3 3-3 3",
    crossbeam: "M3 10h18m-14 0V5H4v12h3v-7m10 0V5h3v12h-3v-7M12 10v11",
    handoff: "M3 18h18M8 18v-6h8v6m-4-6V3m-3 4 3 3 3-3M5 4H3v8h2m14-8h2v8h-2",
    collar: "M6 3v5m12-5v5M6 8H4v4a8 8 0 0 0 16 0V8h-2M9 12a3 3 0 0 0 6 0",
    warrant: "M6 4h12v15l-3-2-3 2-3-2-3 2Zm3 4h6m-6 3h6",
    pushfork: "M4 12h9m0-5v10m4-12v14m-4-7h3m3 0h3",
    liftbag: "M4 13c0-4 2-7 4-7s4 3 4 7M12 13c0-4 2-7 4-7s4 3 4 7M4 13h16m-4 0v5m-8-5v5m-3 0h14",
    skimnet: "M3 5h5m0 0 12 8M8 5l3 15m0 0 9-7m-9 7 5-10m-4 1 5 6",
    boombrake: "M3 5h10v13H3Zm3 3v7m4-7v7m3-4h6m-1-3 3 3-3 3M3 21h11",
    highline: "M3 9 21 5M4 9v10m16-14v14m-8-12v6m-3 0h6l-1 5h-4Z",
    stormdrogue: "M5 6h14l-3 10H8L5 6Zm3 0 2 10m6-10-2 10m-2 0v5M5 2l3 4m11-4-3 4",
    cutcleat: "M4 17 9 12m4-4 5-5M4 7l4 4m5 3 5 5m-9-2 6-9",
    quayrudder: "M4 8h6v4H4Zm0 4v7m4-7v7m3-2h7l3-3h-8m2-9a4 4 0 0 1 4 4m-2-1 2 2 2-2",
    gatebalance: "M4 5h6v14H4m16-14h-6v14h6M10 9h4m-2-5v12m-2-5h4m-4 6h4",
    gatheringwinch: "M3 5h18M6 5v7m12-7v7M5 12h14v6H5Zm5 0v6m4-6v6M3 20h18",
    panshoes: "M3 10h17l-3 5H7l-4-5Zm4 5-2 3h6m4-3-2 3h6M6 5l4 3m3-3 4 3",
    releasesight: "M4 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm4-4h5m3-3 3 3-3 3m2-3h3",
    quickhandoff: "M12 3v8m0 0 4 3v4H8v-4l4-3Zm-8-4v4m-2-2h4m12-2v4m-2-2h4m-1 10H5",
    patch: "M5 6h14v12H5ZM8 9l2 2m4-2 2 2m-8 2 2 2m4-2 2 2"
  };

  const PATH_NOTE = {
    "Shared Basics": "Always on, whatever you fit.",
    Pilotage: "Control the tug through tight water.",
    "Heavy Haul": "Tow more freight per trip.",
    Deckwork: "Work the rope, hook and spring casts."
  };
  const PATH_KEY = {
    "Shared Basics": "basics",
    Pilotage: "pilotage",
    "Heavy Haul": "haul",
    Deckwork: "deck"
  };

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function svg(tag, attrs = {}) {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  }

  function icon(id) {
    const s = svg("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" });
    s.append(svg("path", {
      d: ICONS[id] || "M4 12h16m-8-8v16",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.65",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }));
    return s;
  }

  function button(cls, text) {
    const b = el("button", cls, text);
    b.type = "button";
    return b;
  }

  // Pips show trained ranks out of the maximum.
  function pips(rank, max, cls = "tl-chart-pips") {
    const p = el("span", cls);
    p.setAttribute("aria-hidden", "true");
    for (let i = 0; i < max; i++) p.append(el("i", i < rank ? "on" : ""));
    return p;
  }

  // Columns are the number of steps from the path's root; rows come from a
  // leaf-first walk so every parent sits level with the middle of its children.
  function layout(rows) {
    const byId = new Map(rows.map(r => [r.id, r]));
    const kids = new Map();
    for (const r of rows) {
      if (!byId.has(r.needs)) continue;
      const list = kids.get(r.needs) || [];
      list.push(r);
      kids.set(r.needs, list);
    }
    const at = new Map();
    let leaves = 0;
    let depth = 0;
    function walk(r, d) {
      const children = kids.get(r.id) || [];
      let row;
      if (children.length) {
        const ys = children.map(c => walk(c, d + 1));
        row = (ys[0] + ys[ys.length - 1]) / 2;
      } else {
        row = leaves++;
      }
      depth = Math.max(depth, d);
      at.set(r.id, { col: d, row });
      return row;
    }
    rows.filter(r => !byId.has(r.needs)).forEach(r => walk(r, 0));
    return { at, cols: depth + 1, rowsCount: Math.max(1, leaves) };
  }

  const stateOf = r => r.reserve ? "In reserve"
    : r.active ? (r.rank === r.maxRank ? "Mastered" : "Active")
    : r.lockedReason ? "Locked"
    : r.canBuy ? "Trainable"
    : "Save up";

  root.TowlineSkillTree = Object.freeze({
    create({
      mount = document.body,
      getRows,
      getBalance,
      buy,
      onChange,
      paths = [],
      getPath = () => null,
      choosePath
    }) {
      const dialog = el("dialog", "tl-tree tl-chart");
      dialog.setAttribute("aria-label", "Rigging chart: skill tree");
      const wrap = el("div", "tl-tree-wrap");

      // Header: back, title, purse.
      const head = el("header", "tl-tree-head");
      const id = el("div", "tl-tree-id");
      id.append(el("p", "tl-tree-kicker", "TOWLINE  /  BOAT SHED"), el("h2", "", "Rigging chart"));
      const back = button("tl-tree-back", "‹  Boat shed");
      back.setAttribute("aria-label", "Back to Boat Shed");
      const purse = el("div", "tl-tree-purse");
      purse.append(el("small", "", "PURSE"));
      const purseValue = el("b");
      purse.append(purseValue);
      head.append(back, id, purse);

      // Fitting: the one path that sails with you.
      const fittings = el("section", "tl-fittings");
      fittings.setAttribute("aria-label", "Fit one skill path");
      fittings.append(el("p", "tl-tree-kicker", "FIT ONE PATH PER VOYAGE"));
      const fitCards = el("div", "tl-fitting-cards");
      const fitStatus = el("p", "tl-fitting-status");
      fitStatus.setAttribute("role", "status");
      const fitButtons = new Map();
      for (const p of paths) {
        const b = button("tl-fitting-card");
        b.dataset.path = p;
        b.dataset.tone = PATH_KEY[p] || "";
        const meter = el("span", "tl-fitting-meter");
        meter.append(el("i"));
        b.append(el("strong", "", p), el("small", "", PATH_NOTE[p] || ""), meter, el("span", "tl-fitting-count"));
        b.onclick = () => {
          if (choosePath?.(p)) {
            branch = p;
            selected = "";
            onChange?.();
            render();
          }
        };
        fitButtons.set(p, b);
        fitCards.append(b);
      }
      fittings.append(fitCards, fitStatus);

      const note = el("p", "tl-tree-note");
      const body = el("div", "tl-tree-body");
      const map = el("div", "tl-tree-map");
      const tabs = el("div", "tl-tree-switches");
      tabs.setAttribute("role", "group");
      tabs.setAttribute("aria-label", "Browse the skill chart");
      const legend = el("ul", "tl-chart-legend");
      legend.setAttribute("aria-label", "Key");
      for (const [state, label] of [["Mastered", "Mastered"], ["Active", "Trained"], ["Trainable", "Can train now"], ["Save up", "Save up"], ["Locked", "Locked"]]) {
        const li = el("li");
        li.dataset.state = state;
        li.append(el("i"), document.createTextNode(label));
        legend.append(li);
      }
      const sea = el("div", "tl-chart-sea");
      const chart = el("div", "tl-tree-chart");
      chart.setAttribute("role", "group");
      sea.append(chart);

      // Mouse drag moves the chart without activating the skill under the pointer.
      // Touch stays native so swipes and momentum scrolling keep working.
      let pan = null;
      let suppressMouseClick = false;
      const endPan = () => {
        if (!pan) return;
        const { id } = pan;
        pan = null;
        sea.classList.remove("is-panning");
        if (sea.hasPointerCapture(id)) sea.releasePointerCapture(id);
      };
      sea.addEventListener("pointerdown", ev => {
        if (ev.pointerType !== "mouse" || ev.button !== 0 || !ev.target.closest(".tl-tree-chart")) return;
        suppressMouseClick = false;
        if (sea.scrollWidth <= sea.clientWidth && sea.scrollHeight <= sea.clientHeight) return;
        pan = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, left: sea.scrollLeft, top: sea.scrollTop, dragging: false };
      });
      root.addEventListener("pointermove", ev => {
        if (!pan || ev.pointerId !== pan.id) return;
        if (!(ev.buttons & 1)) { endPan(); return; }
        const dx = ev.clientX - pan.x, dy = ev.clientY - pan.y;
        if (!pan.dragging) {
          if (Math.hypot(dx, dy) < 5) return;
          pan.dragging = true;
          suppressMouseClick = true;
          sea.setPointerCapture(ev.pointerId);
          sea.classList.add("is-panning");
        }
        ev.preventDefault();
        sea.scrollLeft = pan.left - dx;
        sea.scrollTop = pan.top - dy;
      });
      for (const event of ["pointerup", "pointercancel"]) {
        root.addEventListener(event, ev => { if (ev.pointerId === pan?.id) endPan(); });
      }
      sea.addEventListener("lostpointercapture", endPan);
      root.addEventListener("blur", endPan);
      dialog.addEventListener("close", endPan);
      sea.addEventListener("click", ev => {
        if (!suppressMouseClick || !ev.detail || (ev.pointerType && ev.pointerType !== "mouse")) return;
        suppressMouseClick = false;
        ev.preventDefault();
        ev.stopImmediatePropagation();
      }, true);

      const next = button("tl-chart-next");
      next.hidden = true;
      const detail = el("section", "tl-tree-detail");
      const status = el("div", "tl-tree-status");
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      map.append(tabs, legend, sea, next);
      body.append(map, detail);
      wrap.append(head, fittings, note, body, status);
      dialog.append(wrap);
      mount.append(dialog);

      let branch = "";
      let selected = "";
      let returnFocus = null;
      let all = [];
      let nodes = new Map();
      const narrowQuery = typeof matchMedia === "function" ? matchMedia("(max-width:680px)") : null;
      let drawnNarrow = null;

      const rowsNow = () => {
        const r = getRows();
        return Array.isArray(r) ? r : r.rows || [];
      };

      const tally = list => ({
        ranks: list.reduce((s, r) => s + r.rank, 0),
        max: list.reduce((s, r) => s + r.maxRank, 0)
      });

      function select(row, scroll) {
        selected = row.id;
        for (const [k, n] of nodes) n.setAttribute("aria-pressed", String(k === selected));
        showDetail(row);
        if (scroll) nodes.get(row.id)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
      }

      function render() {
        all = rowsNow();
        const fitted = getPath();
        const branches = ["Shared Basics", ...paths].filter(b => all.some(r => r.branch === b));
        fitStatus.textContent = (fitted ? "Fitted: " + fitted + ". " : "Shared basics only. ") + "Switch free at the shed. All purchased ranks are kept.";
        for (const [p, b] of fitButtons) {
          const t = tally(all.filter(r => r.branch === p));
          b.setAttribute("aria-pressed", String(p === fitted));
          b.style.setProperty("--fill", t.max ? (100 * t.ranks / t.max).toFixed(1) + "%" : "0%");
          b.querySelector(".tl-fitting-count").textContent = t.ranks + " / " + t.max + " ranks";
        }
        if (!branches.includes(branch)) branch = (all.find(r => r.active) || all[0])?.branch;
        const here = all.filter(r => r.branch === branch);
        const pick = here.find(r => r.id === selected) || here.find(r => r.active) || here[0];
        selected = pick?.id;
        purseValue.textContent = money(getBalance());
        const active = all.filter(r => r.active).length;
        const reserve = all.filter(r => r.reserve).length;
        note.textContent = active + " trained skills active" + (reserve ? " · " + reserve + " in reserve" : "") + ". Shared basics are always on.";

        tabs.replaceChildren();
        branches.forEach((b, i) => {
          const t = tally(all.filter(r => r.branch === b));
          const tab = button("tl-tree-switch");
          tab.dataset.tone = PATH_KEY[b] || "";
          tab.append(el("small", "", "0" + (i + 1)), document.createTextNode(b), el("span", "tl-switch-count", t.ranks + "/" + t.max));
          tab.setAttribute("aria-pressed", String(b === branch));
          if (b === fitted) tab.dataset.fitted = "true";
          tab.addEventListener("click", () => {
            if (b === branch) return;
            branch = b;
            selected = null;
            render();
            tabs.children[i].focus({ preventScroll: true });
            sea.scrollLeft = 0;
          });
          tabs.append(tab);
        });

        chart.replaceChildren();
        nodes = new Map();
        chart.dataset.tone = PATH_KEY[branch] || "";
        if (!pick) {
          detail.replaceChildren(el("h3", "", "No skills available"));
          next.hidden = true;
          return;
        }

        const { at, cols, rowsCount } = layout(here);
        const narrow = !!narrowQuery?.matches;
        drawnNarrow = narrow;
        const colW = narrow ? 124 : 168;
        const rowH = narrow ? 92 : 104;
        const padX = narrow ? 58 : 84;
        const padY = narrow ? 50 : 58;
        const w = padX * 2 + (cols - 1) * colW;
        const h = padY * 2 + (rowsCount - 1) * rowH;
        const pos = p => ({ x: padX + p.col * colW, y: padY + p.row * rowH });
        chart.style.width = w + "px";
        chart.style.height = h + "px";
        chart.setAttribute("aria-label", branch + " skill connections");

        // Depth soundings along the top: one per column.
        const ruler = el("div", "tl-chart-ruler");
        ruler.setAttribute("aria-hidden", "true");
        for (let c = 0; c < cols; c++) {
          const tick = el("span", "", String(c + 1).padStart(2, "0"));
          tick.style.left = padX + c * colW + "px";
          ruler.append(tick);
        }
        chart.append(ruler);

        const ropes = svg("svg", {
          "aria-hidden": "true",
          viewBox: "0 0 " + w + " " + h,
          width: w,
          height: h,
          class: "tl-tree-wires"
        });
        const byId = new Map(all.map(r => [r.id, r]));
        for (const r of here) {
          const to = at.get(r.id);
          if (!to) continue;
          const b = pos(to);
          const from = at.get(r.needs);
          if (from) {
            const a = pos(from);
            const mid = (a.x + b.x) / 2;
            const parent = byId.get(r.needs);
            const live = !r.lockedReason || (parent && parent.rank >= 2);
            ropes.append(svg("path", {
              d: "M" + a.x + " " + a.y + "C" + mid + " " + a.y + " " + mid + " " + b.y + " " + b.x + " " + b.y,
              fill: "none",
              class: r.rank ? "tl-tree-wire-live tl-wire-trained" : live ? "tl-tree-wire-live" : ""
            }));
          } else if (r.needs && byId.has(r.needs)) {
            // The path's root hangs off a skill from another branch: draw a lead
            // in from the chart edge and name it.
            ropes.append(svg("path", {
              d: "M0 " + b.y + "H" + b.x,
              fill: "none",
              class: "tl-wire-lead" + (byId.get(r.needs).rank >= 2 ? " tl-tree-wire-live" : "")
            }));
            const tag = el("span", "tl-chart-lead", "from " + byId.get(r.needs).name);
            tag.style.top = b.y + "px";
            chart.append(tag);
          }
        }
        chart.append(ropes);

        for (const r of here) {
          const p = at.get(r.id);
          if (!p) continue;
          const xy = pos(p);
          const state = stateOf(r);
          const n = button("tl-tree-node");
          n.style.left = xy.x + "px";
          n.style.top = xy.y + "px";
          n.dataset.skillNode = r.id;
          n.dataset.state = state;
          n.setAttribute("aria-pressed", String(r.id === selected));
          n.setAttribute("aria-label", r.name + ", " + state + ", rank " + r.rank + " of " + r.maxRank + (r.nextPrice != null && !r.lockedReason ? ", next rank " + money(r.nextPrice) : ""));
          const mark = el("span", "tl-tree-mark");
          mark.append(icon(r.id));
          const label = el("span", "tl-node-label");
          label.append(el("strong", "", r.name));
          const sub = el("span", "tl-tree-node-state");
          sub.append(pips(r.rank, r.maxRank), document.createTextNode(
            r.rank === r.maxRank ? "Mastered"
              : r.lockedReason ? "Locked"
              : money(r.nextPrice)));
          label.append(sub);
          n.append(mark, label);
          n.addEventListener("click", ev => {
            select(r);
            if (ev.detail > 0 && narrow) detail.scrollIntoView({ block: "start", behavior: "instant" });
          });
          n.addEventListener("keydown", ev => {
            const ids = here.map(x => x.id);
            const i = ids.indexOf(r.id);
            const go = ev.key === "ArrowLeft" || ev.key === "ArrowUp" ? ids[i - 1]
              : ev.key === "ArrowRight" || ev.key === "ArrowDown" ? ids[i + 1]
              : null;
            if (!go) return;
            ev.preventDefault();
            nodes.get(go).focus();
            nodes.get(go).click();
          });
          nodes.set(r.id, n);
          chart.append(n);
        }

        // The cheapest rank you can afford right now in this branch.
        const cheap = here.filter(r => r.canBuy).sort((a, b) => a.nextPrice - b.nextPrice)[0];
        next.hidden = !cheap;
        if (cheap) {
          next.textContent = "";
          next.append(el("small", "", "CAN TRAIN NOW"), document.createTextNode(cheap.name + " " + roman(cheap.rank + 1) + " · " + money(cheap.nextPrice)));
          next.onclick = () => {
            select(cheap, true);
            nodes.get(cheap.id)?.focus({ preventScroll: true });
          };
        }
        showDetail(pick);
      }

      function showDetail(r) {
        detail.replaceChildren();
        detail.dataset.state = stateOf(r);
        detail.dataset.tone = PATH_KEY[r.branch] || "";
        detail.setAttribute("aria-label", r.name + " skill details");
        const kicker = el("p", "tl-tree-kicker", r.branch.toUpperCase() + "  /  SKILL " + String(all.filter(x => x.branch === r.branch).indexOf(r) + 1).padStart(2, "0"));
        const title = el("div", "tl-detail-title");
        const mark = el("span", "tl-tree-mark");
        mark.append(icon(r.id));
        title.append(mark, el("h3", "", r.name));
        const ranks = el("div", "tl-tree-ranks");
        ranks.append(el("strong", "", stateOf(r)), pips(r.rank, r.maxRank, "tl-chart-pips tl-pips-big"), document.createTextNode("Rank " + r.rank + " of " + r.maxRank));
        detail.append(kicker, title, ranks);
        const line = (label, text, cls = "") => {
          if (!text) return;
          const p = el("p", "tl-tree-line " + cls);
          p.append(el("span", "", label), document.createTextNode(text));
          detail.append(p);
        };
        if (r.currentEffect) line(r.active ? "On your boat" : "At your rank", r.currentEffect);
        if (r.nextEffect) line("Rank " + roman(r.rank + 1), r.nextEffect, "tl-line-next");
        if (r.lockedReason) line(r.fitted ? "To unlock" : "Not fitted", r.lockedReason.replace(/^Needs /, ""), "tl-line-lock");
        else if (r.requirements) line("Prerequisites met", r.requirements);
        if (!r.lockedReason && r.shortfall > 0) line("Still needed", money(r.shortfall) + " in banked freight.", "tl-line-lock");

        const toMap = button("tl-tree-map-link", "↑ Back to the chart");
        toMap.addEventListener("click", () => {
          const n = nodes.get(r.id);
          n?.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
          n?.focus({ preventScroll: true });
        });
        detail.append(toMap);

        const actions = el("div", "tl-tree-actions");
        detail.append(actions);
        if (r.nextPrice === null || r.nextPrice === undefined) return;
        const label = r.lockedReason
          ? "Locked · " + money(r.nextPrice)
          : (r.rank ? "Train rank " + roman(r.rank + 1) : "Train rank I") + " · " + money(r.nextPrice);
        const train = button("tl-tree-action", label);
        train.dataset.stage = "train";
        train.disabled = !r.canBuy;
        train.addEventListener("click", () => {
          if (!buy(r.id)) return;
          onChange?.();
          render();
          const now = all.find(x => x.id === r.id);
          status.textContent = "Trained " + r.name + " to rank " + roman(now.rank) + ". " +
            (now.active ? "It’s active." : "It’s in reserve until you fit " + now.branch + " at the shed.");
          nodes.get(r.id)?.classList.add("tl-node-trained");
          const focus = detail.querySelector('[data-stage="train"]:not(:disabled)') || detail.querySelector("button:not(:disabled)") || nodes.get(r.id);
          focus?.focus({ preventScroll: true });
        });
        actions.append(train);
      }

      // Node spacing is worked out for the phone or desktop layout when the chart is
      // drawn, and the CSS resizes nodes at the same 680px breakpoint. If the window
      // crosses it while the chart is open, draw again so nodes keep their spacing.
      // Window resize is a backup in case a breakpoint change event is missed.
      const relayout = () => {
        if (!dialog.open || !!narrowQuery?.matches === drawnNarrow) return;
        const focusedId = document.activeElement?.dataset?.skillNode;
        render();
        const keep = nodes.get(focusedId || selected);
        if (focusedId) keep?.focus({ preventScroll: true });
        keep?.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
      };
      if (narrowQuery?.addEventListener) narrowQuery.addEventListener("change", relayout);
      else narrowQuery?.addListener?.(relayout);
      if (narrowQuery) root.addEventListener?.("resize", relayout);

      back.onclick = () => dialog.close();
      dialog.addEventListener("close", () => {
        if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      });

      return {
        open(from) {
          if (dialog.open) return;
          returnFocus = from || document.activeElement;
          status.textContent = "";
          branch = getPath() || "Shared Basics";
          selected = "";
          render();
          dialog.showModal();
          dialog.scrollTop = 0;
          sea.scrollLeft = 0;
          back.focus({ preventScroll: true });
        },
        close() {
          if (dialog.open) dialog.close();
        },
        isOpen: () => dialog.open,
        refresh() {
          if (dialog.open) render();
        }
      };
    }
  });
}(typeof window === "undefined" ? globalThis : window);
