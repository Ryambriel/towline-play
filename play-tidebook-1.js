(() => {
  "use strict";
  /* Towline play, "Open Waters" harbour scenery, version 3.
   * Each harbour has its own look. This includes the animated
   * scenery for the ten Open Waters harbours.
   *  - each harbour gets a water colour, a stone type (snowy, salt-crusted, basalt with
   *    lava cracks, coral, mossy, blossom-covered, earthy or wet slate) and a sea floor
   *    (reed beds, lily pads, ice shelf, salt pans, kelp beds, sand shoals, ash);
   *  - sharks circling the later harbours, with a warning ring when one gives chase;
   *  - live scenery under the rocks: kelp swaying, ice floes, wood chips, leaves and petals
   *    drifting, sunlight caustics, whitecaps;
   *  - weather over everything: snow, rain, fog banks, embers and volcanic steam, dusk,
   *    a gas-lit night with pools of light, and the northern lights.
   * Gale Point keeps its classic look. With prefers-reduced-motion nothing moves.
   */
  const OW_THEMES = {
    bellmouth: { stones: "limestone", floor: "sand", live: "caustics", glints: 1.5 },
    cutwater: { water: "#21504b", stones: "earth", floor: "reeds" },
    slingwater: { water: "#2b5043", stones: "moss", floor: "lilies", live: "leaves" },
    fiddler: { water: "#2c5867", stones: "snow", floor: "ice", live: "floes", sky: "snow" },
    cable: { water: "#213e47", live: "whitecaps", sky: "rain" },
    lantern: { water: "#1d3651", stones: "slate", sky: "dusk" },
    boom: { water: "#33493a", stones: "earth", floor: "reeds", live: "chips" },
    brine: { water: "#2a6667", stones: "salt", floor: "salt", glints: 2.1 },
    needle: { water: "#2b4846", stones: "moss", sky: "fog" },
    kelp: { stones: "moss", floor: "kelp", live: "kelp" },
    coral: { stones: "coral", floor: "sand", live: "caustics", glints: 1.7 },
    petal: { stones: "blossom", live: "petals" },
    ember: { stones: "basalt", floor: "ash", sky: "embers" },
    gaslight: { stones: "slate", sky: "night" },
    aurora: { stones: "snow", floor: "ice", live: "floes", sky: "aurora" },
    serpent: { stones: "moss", floor: "lilies", live: "leaves", sky: "fog", fog: 0.55 },
    maze: { stones: "slate", floor: "wrecks", sky: "rain" },
    glacier: { stones: "snow", floor: "ice", live: "floes", sky: "snow", glints: 1.6 },
    cinder: { stones: "basalt", floor: "ash", sky: "embers" },
  };
  const OW_STONES = {
    limestone: [
      ["#f2daa7", "#c4ae7c", "#958662", "#675d43"],
      ["#ffe9b5", "#d9bf87", "#a68f61", "#705941"],
    ],
    snow: [
      ["#ffffff", "#e4eef3", "#b8cdd8", "#7b95a3"],
      ["#f4f8fa", "#d5e3ea", "#a6bccb", "#6c8796"],
    ],
    salt: [
      ["#fdfaf1", "#ebe4d4", "#c8bea8", "#928770"],
      ["#f6f3ea", "#dcd6c6", "#b7ad98", "#827863"],
    ],
    basalt: [
      ["#6e6a69", "#4c4746", "#343030", "#1c191a"],
      ["#5f5d5f", "#434042", "#2e2b2e", "#181618"],
    ],
    coral: [
      ["#f8e0bd", "#e8bb91", "#c98b6b", "#8d5a49"],
      ["#f7d8d0", "#e9aa9d", "#c9786f", "#8a4c4c"],
      ["#efe7c8", "#d6c79c", "#ad9b70", "#73654a"],
    ],
    moss: [
      ["#bcc8a2", "#8d9e79", "#61755b", "#3d4b3f"],
      ["#c3c4a4", "#97987a", "#6b6c57", "#44453a"],
    ],
    blossom: [
      ["#ece0d4", "#c7b8ab", "#95877e", "#605651"],
      ["#e6dbd8", "#c0b0ac", "#8e7f7c", "#5c5150"],
    ],
    earth: [
      ["#d6c29d", "#aa9676", "#7b6b56", "#4d4438"],
      ["#cdbd9c", "#a19176", "#736656", "#4a4239"],
    ],
    slate: [
      ["#9ca5af", "#717a86", "#4d5460", "#2c313a"],
      ["#a3a6ad", "#777b84", "#51555e", "#2f3239"],
    ],
  };
  const OW_HINT = {
    cutwater: " · Complete both Gale Point contracts",
    slingwater: " · Bank a tow at Cutwater Reach",
    fiddler: " · Bank a Slingwater cast ticket",
    bellmouth: " · $125 Cable Sound shift",
    coral: " · $120 at Kelpwater Cove",
    petal: " · $150 at Coral Shallows",
    serpent: " · $150 at Petal Strait",
    maze: " · $150 at Serpent Run",
    gaslight: " · $250 Ember Bay shift",
    aurora: " · $300 Gaslight shift",
    glacier: " · $300 Aurora shift",
    cinder: " · $300 Glacier shift",
  };
  const OW_SURVEY = {
    bellmouth: [
      [
        "West Notch",
        671,
        470,
        "The short way into the ring. Line the tug and the tow up before entering; keep a long line out of this gap.",
      ],
      [
        "East Mouth",
        1318,
        470,
        "A longer route with room to turn. Bring the four valuable pieces from inside the ring back to Bell Pier.",
      ],
    ],
    ember: [
      [
        "Cool Shallows",
        420,
        640,
        "Western water stays cool and open. Short trips, small lots, almost no rocks.",
      ],
      [
        "The Caldera",
        1100,
        470,
        "Heavy freight rings the volcano. Take wide turns: the black rocks reach further than the steam suggests.",
      ],
    ],
    gaslight: [
      [
        "Centre Lane",
        980,
        500,
        "The run from Lamp Quay, but three moles reach into it from alternate sides. Weave, and keep the line short.",
      ],
      [
        "The Outer Lanes",
        1000,
        150,
        "North and south lanes pay best. Each has one gap in its breakwater and its own moles to dodge.",
      ],
    ],
    aurora: [
      ["The Mouth", 500, 450, "Wide water near Snow Pier. Light freight, room to turn with a long line."],
      [
        "Fjord Head",
        1650,
        450,
        "Three ridges cross the narrows from alternate sides. The last gap is tight: come out with a short line or the ridge will catch your tail.",
      ],
    ],
    glacier: [
      ["First Rank", 380, 230, "Gaps high and low in the first rank. Small lots between it and Berg Pier."],
      [
        "The Calving Face",
        1600,
        500,
        "Four ranks out. The best freight in the bay, and four gaps to thread on the way home.",
      ],
    ],
    cinder: [
      ["Smoke Corner", 300, 375, "The near cells around Slag Quay. Easy to learn, small money."],
      [
        "The Furnace",
        1650,
        375,
        "The far wall of the labyrinth. The richest freight in any harbour, and the longest way home.",
      ],
    ],
  };
  const owTheme = () => OW_THEMES[s.id] || {};
  const owStones = () => OW_STONES[owTheme().stones] || null;
  const owGlint = () => owTheme().glints || 1;
  let owCache = null;
  /* Things placed once per harbour (seeded, so the same every visit). */
  function owScene() {
    if (owCache && owCache.id === s.id && owCache.w === s.w) return owCache;
    const th = owTheme(),
      rnd = G(s.w + 17, s.h * 3 + 5),
      w = s.w,
      ht = s.h;
    const clear = (x, y, pad) =>
      !s.rocks.some(([rx, ry, rr]) => (x - rx) ** 2 + (y - ry) ** 2 < (rr + pad) ** 2) &&
      !s.docks.some((dk) => (x - dk.x) ** 2 + (y - dk.y) ** 2 < (dk.r + 70) ** 2);
    const spots = (n, pad) => {
      const out = [];
      for (let k = 0; k < n * 6 && out.length < n; k++) {
        const x = rnd() * w,
          y = rnd() * ht;
        clear(x, y, pad) && out.push([x, y, rnd(), rnd()]);
      }
      return out;
    };
    owCache = {
      id: s.id,
      w,
      kelp: th.live === "kelp" ? spots(Math.round((w * ht) / 52000), 34) : [],
      drift: ["floes", "chips", "leaves", "petals"].includes(th.live)
        ? spots(
            th.live === "chips"
              ? Math.round((w * ht) / 16000)
              : th.live === "floes"
                ? Math.round((w * ht) / 48000) + 4
                : Math.round((w * ht) / 22000),
            10,
          )
        : [],
      fog:
        th.sky === "fog"
          ? Array.from({ length: Math.round((w * ht) / 90000) + 5 }, () => [
              rnd() * w,
              rnd() * ht,
              260 + rnd() * 320,
              rnd(),
            ])
          : [],
    };
    return owCache;
  }
  /* ---- stones -------------------------------------------------------------------- */
  function owRockExtra(ctx, rnd, fleck, seed) {
    const kind = owTheme().stones;
    if (!kind) return;
    const dot = (x, y, r, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.2832);
      ctx.fill();
    };
    if (kind === "snow") {
      ctx.fillStyle = "rgba(252,254,255,.9)";
      ctx.beginPath();
      ctx.ellipse(-8, -20, 42, 27, -0.35, 0, 6.2832);
      ctx.fill();
      ctx.fillStyle = "rgba(170,200,220,.35)";
      ctx.beginPath();
      ctx.ellipse(-2, -4, 40, 10, -0.35, 0, 3.1416);
      ctx.fill();
      for (let k = 0; k < 10; k++)
        dot((rnd() - 0.5) * 80, (rnd() - 0.2) * 60, (0.8 + rnd() * 1.6) * fleck, "rgba(255,255,255,.85)");
    } else if (kind === "salt") {
      for (let k = 0; k < 46; k++)
        dot((rnd() - 0.5) * 96, (rnd() - 0.5) * 96, (0.7 + rnd() * 1.8) * fleck, "rgba(255,255,250,.7)");
      ctx.strokeStyle = "rgba(255,255,248,.55)";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 47, 0, 6.2832);
      ctx.stroke();
    } else if (kind === "basalt") {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let c = 1 + Math.floor(seed * 3); c > 0; c--) {
        let x = (rnd() - 0.5) * 50,
          y = (rnd() - 0.5) * 50;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let k = 0; k < 4; k++) {
          x += (rnd() - 0.5) * 30;
          y += (rnd() - 0.5) * 30;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(255,120,40,.35)";
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.strokeStyle = "#ff9a48";
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.strokeStyle = "#ffe0a0";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
      ctx.restore();
      for (let k = 0; k < 20; k++)
        dot((rnd() - 0.5) * 90, (rnd() - 0.5) * 90, (0.5 + rnd()) * fleck, "rgba(200,210,220,.25)");
    } else if (kind === "coral") {
      for (let c = 0; c < 5; c++) {
        const a = rnd() * 6.2832,
          r0 = 34 + rnd() * 10;
        for (let k = 0; k < 7; k++)
          dot(
            Math.cos(a) * r0 + (rnd() - 0.5) * 12,
            Math.sin(a) * r0 + (rnd() - 0.5) * 12,
            (1.2 + rnd() * 2) * fleck,
            k % 2 ? "rgba(255,140,120,.55)" : "rgba(255,206,140,.5)",
          );
      }
    } else if (kind === "moss") {
      for (let c = 0; c < 4; c++) {
        const cx = (rnd() - 0.5) * 60,
          cy = (rnd() - 0.6) * 50;
        for (let k = 0; k < 16; k++)
          dot(
            cx + (rnd() - 0.5) * 22,
            cy + (rnd() - 0.5) * 16,
            (1 + rnd() * 2) * fleck,
            k % 3 ? "rgba(98,142,74,.5)" : "rgba(150,176,90,.45)",
          );
      }
    } else if (kind === "blossom") {
      for (let k = 0; k < 26; k++) {
        const x = (rnd() - 0.5) * 84,
          y = (rnd() - 0.6) * 70;
        ctx.fillStyle = k % 3 ? "rgba(250,190,205,.8)" : "rgba(255,226,234,.85)";
        ctx.beginPath();
        ctx.ellipse(x, y, 2.4 * fleck, 1.4 * fleck, rnd() * 3, 0, 6.2832);
        ctx.fill();
      }
    } else if (kind === "earth") {
      ctx.fillStyle = "rgba(96,70,40,.16)";
      ctx.fillRect(-55, -55, 110, 110);
      ctx.strokeStyle = "rgba(70,56,36,.35)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 4, 46, 0.2, 2.9);
      ctx.stroke();
    } else if (kind === "slate") {
      ctx.fillStyle = "rgba(10,20,40,.18)";
      ctx.fillRect(-55, -55, 110, 110);
      ctx.strokeStyle = "rgba(255,214,140,.22)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 46, 3.6, 5.2);
      ctx.stroke();
    }
  }
  /* ---- sea floor, drawn once into the water layer ------------------------------------ */
  function owSeaFloor(ctx, w, ht) {
    const th = owTheme(),
      floor = th.floor;
    if (!floor) return;
    const rnd = G(w * 5 + 3, ht + 29);
    const blob = (x, y, r, col, a) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(" + col + "," + a + ")");
      g.addColorStop(1, "rgba(" + col + ",0)");
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    };
    ctx.save();
    if (floor === "sand") {
      for (const [x, y, r] of s.rocks) blob(x, y, r * 2.4, "236,226,170", 0.32);
      for (let k = 0; k < Math.round((w * ht) / 30000); k++)
        blob(rnd() * w, rnd() * ht, 60 + rnd() * 140, "226,220,160", 0.12 + rnd() * 0.12);
      for (let k = 0; k < Math.round((w * ht) / 9000); k++) {
        ctx.fillStyle = "rgba(250,244,200,.18)";
        ctx.fillRect(rnd() * w, rnd() * ht, 1.5, 1.5);
      }
    } else if (floor === "kelp") {
      for (let k = 0; k < Math.round((w * ht) / 40000); k++)
        blob(rnd() * w, rnd() * ht, 80 + rnd() * 120, "10,40,26", 0.32);
    } else if (floor === "salt") {
      for (let k = 0; k < Math.round((w * ht) / 36000); k++)
        blob(rnd() * w, rnd() * ht, 70 + rnd() * 150, "210,240,232", 0.16);
    } else if (floor === "ash") {
      for (let k = 0; k < Math.round((w * ht) / 34000); k++)
        blob(rnd() * w, rnd() * ht, 80 + rnd() * 160, "10,12,14", 0.28);
      for (const [x, y] of s.vents || []) blob(x, y, 260, "255,110,40", 0.16);
    } else if (floor === "wrecks") {
      for (let k = 0, placed = 0; k < 60 && placed < Math.round((w * ht) / 150000) + 3; k++) {
        const x = 60 + rnd() * (w - 120),
          y = 60 + rnd() * (ht - 120);
        if (
          s.rocks.some(([rx, ry, rr]) => Math.hypot(x - rx, y - ry) < rr + 62) ||
          s.docks.some((dk) => Math.hypot(dk.x - x, dk.y - y) < dk.r + 90)
        )
          continue;
        placed++;
        const len = 64 + rnd() * 40,
          wid = 16 + rnd() * 7;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rnd() * 6.28);
        ctx.fillStyle = "rgba(6,16,18,.3)";
        ctx.beginPath();
        ctx.moveTo(-len / 2, 0);
        ctx.quadraticCurveTo(-len / 5, -wid, len / 2, -wid * 0.45);
        ctx.lineTo(len / 2, wid * 0.45);
        ctx.quadraticCurveTo(-len / 5, wid, -len / 2, 0);
        ctx.fill();
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(150,122,84,.24)";
        ctx.lineWidth = 2;
        for (let i = -len / 2 + 12; i < len / 2 - 4; i += 10) {
          const hw = wid * 0.75 * (1 - Math.abs(i / len) * 0.6);
          ctx.beginPath();
          ctx.moveTo(i, -hw);
          ctx.lineTo(i, hw);
          ctx.stroke();
        }
        ctx.strokeStyle = "rgba(150,122,84,.32)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-len / 2 + 5, 0);
        ctx.lineTo(len / 2 - 3, 0);
        ctx.stroke();
        ctx.restore();
      }
    } else if (floor === "reeds") {
      ctx.lineCap = "round";
      const tuft = (x, y) => {
        for (let k = 0; k < 9; k++) {
          const a = -1.57 + (rnd() - 0.5) * 1.1,
            len = 8 + rnd() * 14;
          ctx.strokeStyle = k % 3 ? "rgba(150,160,90,.55)" : "rgba(190,170,100,.5)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(x + (rnd() - 0.5) * 10, y);
          ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
          ctx.stroke();
        }
      };
      for (let x = 20; x < w; x += 34 + rnd() * 40) {
        tuft(x, 10 + rnd() * 24);
        tuft(x + 12, ht - 6 - rnd() * 24);
      }
      for (const [x, y, r] of s.rocks) if (rnd() < 0.5) tuft(x + (rnd() - 0.5) * r * 1.6, y + r * 0.9);
    } else if (floor === "lilies") {
      for (let c = 0; c < Math.round((w * ht) / 60000) + 4; c++) {
        const cx = rnd() < 0.5 ? 20 + rnd() * 120 : w - 20 - rnd() * 120,
          cy = rnd() * ht;
        if (s.docks.some((dk) => Math.hypot(dk.x - cx, dk.y - cy) < dk.r + 90)) continue;
        for (let k = 0; k < 6; k++) {
          const x = cx + (rnd() - 0.5) * 70,
            y = cy + (rnd() - 0.5) * 50,
            r = 6 + rnd() * 8,
            a = rnd() * 6.28;
          ctx.fillStyle = k % 2 ? "#4f7f45" : "#5f8f4f";
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.arc(x, y, r, a + 0.35, a + 6.0);
          ctx.closePath();
          ctx.fill();
          if (rnd() < 0.2) {
            ctx.fillStyle = "#f3d6e2";
            ctx.beginPath();
            ctx.arc(x, y, 2.2, 0, 6.28);
            ctx.fill();
          }
        }
      }
    } else if (floor === "ice") {
      const edge = (x0, y0, x1, y1, nx, ny) => {
        ctx.beginPath();
        const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 26);
        ctx.moveTo(x0 - nx * 60, y0 - ny * 60);
        for (let k = 0; k <= n; k++) {
          const t = k / n,
            d = 10 + rnd() * 26;
          ctx.lineTo(x0 + (x1 - x0) * t + nx * d, y0 + (y1 - y0) * t + ny * d);
        }
        ctx.lineTo(x1 - nx * 60, y1 - ny * 60);
        ctx.closePath();
        ctx.fillStyle = "rgba(236,246,250,.92)";
        ctx.fill();
        ctx.strokeStyle = "rgba(150,190,210,.8)";
        ctx.lineWidth = 2;
        ctx.stroke();
      };
      edge(0, 0, w, 0, 0, 1);
      edge(0, ht, w, ht, 0, -1);
      for (let k = 0; k < Math.round((w * ht) / 16000); k++) {
        const x = rnd() * w,
          y = rnd() * ht;
        if (s.docks.some((dk) => Math.hypot(dk.x - x, dk.y - y) < dk.r + 40)) continue;
        ctx.fillStyle = "rgba(230,242,248,.4)";
        ctx.beginPath();
        ctx.ellipse(x, y, 2 + rnd() * 5, 1.5 + rnd() * 3, rnd() * 3, 0, 6.28);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  /* ---- live scenery under the rocks ---------------------------------------------------- */
  const owIn = (x, y, pad) => x > c - pad && x < c + l + pad && y > h - pad && y < h + d + pad;
  function owSeaLive(ctx, time) {
    const th = owTheme(),
      live = th.live;
    if (!live) return;
    const sc = owScene();
    ctx.save();
    ctx.lineCap = "round";
    if (live === "kelp") {
      for (const [x, y, a, b] of sc.kelp) {
        if (!owIn(x, y, 80)) continue;
        for (let k = 0; k < 3; k++) {
          const ang = a * 6.28 + k * 2.1,
            len = 20 + b * 16 + k * 4,
            sway = Math.sin(time * 0.9 + a * 20 + k) * 5;
          const ex = x + Math.cos(ang) * len + sway,
            ey = y + Math.sin(ang) * len;
          ctx.strokeStyle = k % 2 ? "rgba(96,120,44,.32)" : "rgba(132,142,58,.28)";
          ctx.lineWidth = 3.2 - k * 0.6;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(
            x + Math.cos(ang + 0.6) * len * 0.5 - sway,
            y + Math.sin(ang + 0.6) * len * 0.5,
            ex,
            ey,
          );
          ctx.stroke();
          ctx.fillStyle = "rgba(150,150,60,.34)";
          ctx.beginPath();
          ctx.ellipse(ex, ey, 3.4, 2, ang, 0, 6.28);
          ctx.fill();
        }
      }
    } else if (live === "caustics" && swlTiles?.ripple?.setTransform && typeof DOMMatrix === "function") {
      const p = swlTiles.ripple;
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = p;
      p.setTransform(
        new DOMMatrix()
          .translate(time * 9, -time * 5)
          .rotate(35)
          .scale(0.8),
      );
      ctx.globalAlpha = 0.09;
      ctx.fillRect(c, h, l, d);
      p.setTransform(
        new DOMMatrix()
          .translate(-time * 7, time * 6)
          .rotate(-55)
          .scale(0.65),
      );
      ctx.globalAlpha = 0.07;
      ctx.fillRect(c, h, l, d);
    } else if (live === "whitecaps") {
      const cell = 70,
        x0 = Math.floor(c / cell),
        y0 = Math.floor(h / cell);
      for (let gx = x0; gx <= x0 + Math.ceil(l / cell) + 1; gx++)
        for (let gy = y0; gy <= y0 + Math.ceil(d / cell) + 1; gy++) {
          let k = Math.imul(gx, 2654435761) ^ Math.imul(gy, 40503);
          k = Math.imul(k ^ (k >>> 15), 2246822519) >>> 0;
          const r1 = (k % 997) / 997,
            r2 = ((k >>> 11) % 991) / 991,
            life = (time * 0.35 + r1 * 9) % 3;
          if (life > 1) continue;
          const x = (gx + r2) * cell,
            y = (gy + r1) * cell,
            a = Math.sin(life * 3.1416),
            len = 8 + r1 * 14;
          if (s.rocks.some(([rx, ry, rr]) => (x - rx) ** 2 + (y - ry) ** 2 < (rr + 10) ** 2)) continue;
          ctx.strokeStyle = "rgba(236,244,240," + (a * 0.55).toFixed(3) + ")";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(x - len, y + 2);
          ctx.quadraticCurveTo(x, y - 3, x + len, y + 1);
          ctx.stroke();
        }
    } else {
      const w = s.w,
        ht = s.h;
      for (let n = 0; n < sc.drift.length; n++) {
        const [x0, y0, a, b] = sc.drift[n];
        let x, y, rot;
        if (live === "chips") {
          x = ((((x0 - time * (4 + b * 4)) % (w + 80)) + w + 80) % (w + 80)) - 40;
          y = y0 + Math.sin(time * 0.4 + a * 9) * 5;
          rot = Math.sin(time * 0.3 + b * 7) * 0.4 + a * 6;
        } else {
          x = ((((x0 + time * (3 + b * 4)) % (w + 80)) + w + 80) % (w + 80)) - 40;
          y = y0 + Math.sin(time * 0.5 + a * 11) * 5;
          rot = time * (b - 0.5) * (live === "floes" ? 0.08 : 0.6) + a * 6;
        }
        if (!owIn(x, y, 60)) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        if (live === "floes") {
          const r = 7 + a * 12,
            pts = [];
          for (let k = 0; k < 9; k++) {
            const an = (k / 9) * 6.2832,
              rr = r * (0.78 + 0.22 * Math.sin(k * 2.3 + a * 10));
            pts.push([Math.cos(an) * rr, Math.sin(an) * rr * 0.72]);
          }
          const path = (dx, dy) => {
            ctx.beginPath();
            pts.forEach(([px, py], k) => {
              const [qx, qy] = pts[(k + 1) % 9],
                mx = (px + qx) / 2 + dx,
                my = (py + qy) / 2 + dy;
              k ? ctx.quadraticCurveTo(px + dx, py + dy, mx, my) : ctx.moveTo(mx, my);
            });
            const [px, py] = pts[0],
              [qx, qy] = pts[1];
            ctx.quadraticCurveTo(px + dx, py + dy, (px + qx) / 2 + dx, (py + qy) / 2 + dy);
            ctx.closePath();
          };
          ctx.rotate(-rot);
          path(2, 3);
          ctx.fillStyle = "rgba(10,40,56,.22)";
          ctx.fill();
          ctx.rotate(rot);
          path(0, 0);
          ctx.fillStyle = "rgba(214,232,240,.92)";
          ctx.fill();
          ctx.strokeStyle = "rgba(120,165,188,.7)";
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.save();
          ctx.clip();
          ctx.fillStyle = "rgba(255,255,255,.85)";
          ctx.beginPath();
          ctx.ellipse(-r * 0.15, -r * 0.18, r * 0.72, r * 0.45, 0, 0, 6.28);
          ctx.fill();
          ctx.restore();
        } else if (live === "chips") {
          ctx.fillStyle = ["rgba(222,186,128,.75)", "rgba(196,150,96,.7)", "rgba(236,210,160,.7)"][n % 3];
          ctx.fillRect(-2.5 - a * 2, -1, 5 + a * 4, 2.2);
          if (n % 4 === 0) {
            ctx.fillRect(4, 3, 3, 1.6);
            ctx.fillRect(-6, -4, 2.4, 1.4);
          }
        } else if (live === "leaves") {
          ctx.fillStyle = ["#c58a2e", "#a8622a", "#d4b04a", "#8a7a3a"][n % 4];
          ctx.beginPath();
          ctx.ellipse(0, 0, 5.5, 2.8, 0, 0, 6.28);
          ctx.fill();
          ctx.strokeStyle = "rgba(60,40,20,.5)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(-5, 0);
          ctx.lineTo(6, 0);
          ctx.stroke();
        } else {
          ctx.fillStyle = n % 3 ? "rgba(255,196,212,.9)" : "rgba(255,232,238,.95)";
          for (let k = 0; k < (n % 4 ? 1 : 3); k++) {
            ctx.beginPath();
            ctx.ellipse(k * 5, k * 3, 3.4, 2, k, 0, 6.28);
            ctx.fill();
          }
        }
        ctx.restore();
      }
    }
    ctx.restore();
  }
  /* ---- weather and light, over everything ------------------------------------------------ */
  let owDark = null,
    owFogSprite = null;
  const owHash = (n) => {
    let k = Math.imul(n ^ 0x9e3779b9, 2654435761);
    k ^= k >>> 15;
    k = Math.imul(k, 2246822519);
    k ^= k >>> 13;
    return (k >>> 0) / 4294967296;
  };
  function owLights(ctx, run, alpha, tint) {
    owDark = owDark || document.createElement("canvas");
    const W = Math.ceil(l / 2),
      H = Math.ceil(d / 2);
    if (owDark.width !== W || owDark.height !== H) {
      owDark.width = W;
      owDark.height = H;
    }
    const g = owDark.getContext("2d");
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, W, H);
    g.fillStyle = tint;
    g.globalAlpha = alpha;
    g.fillRect(0, 0, W, H);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "destination-out";
    const hole = (x, y, r, a) => {
      const X = (x - c) / 2,
        Y = (y - h) / 2,
        R = r / 2;
      if (X < -R || Y < -R || X > W + R || Y > H + R) return;
      const gr = g.createRadialGradient(X, Y, 0, X, Y, R);
      gr.addColorStop(0, "rgba(0,0,0," + a + ")");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(X - R, Y - R, 2 * R, 2 * R);
    };
    if (run && run.b) hole(run.b.x, run.b.y, 190, 1);
    for (const [x, y] of swlBuoys) hole(x, y - 20, 95, 0.85);
    for (const dk of s.docks) hole(dk.x, dk.y, dk.r * 2.6, 0.95);
    for (const f of [...((run && run.floats) || []), ...((run && run.cargo) || [])]) hole(f.x, f.y, 52, 0.55);
    ctx.drawImage(owDark, c, h, l, d);
    ctx.globalCompositeOperation = "lighter";
    const warm = (x, y, r, a) => {
      if (!owIn(x, y, r)) return;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, "rgba(255,200,120," + a + ")");
      gr.addColorStop(1, "rgba(255,200,120,0)");
      ctx.fillStyle = gr;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    };
    for (const [x, y] of swlBuoys) warm(x, y - 22, 40, 0.16);
    for (const dk of s.docks) warm(dk.x, dk.y, dk.r * 1.4, 0.08);
    ctx.globalCompositeOperation = "source-over";
  }
  /* Gaslight Basin's chart lights are scenery: their anchors never change the
   * fairway, pickups or collisions. Headings are neutral bearings in radians. */
  const gasLamps = [
    [73, 435, 0.16, 340, 6.8, 0.3],
    [383, 275, -0.62, 448, 7.9, 1.7],
    [385, 726, 0.58, 442, 7.6, 3.2],
    [695, 450, 0.09, 470, 8.8, 0.65],
    [955, 300, -0.18, 437, 8.2, 2.1],
    [628, 711, 0.34, 475, 7.4, 4.6],
    [1246, 265, -0.22, 370, 8.5, 5.0],
    [1285, 723, 0.19, 320, 6.9, 2.7],
    [1403, 550, -2.79, 330, 8.1, 1.1],
  ];
  // Lanterns mark the lanes and gaps in the maze, not the shark patrols.
  const mazeLamps = [
    [74, 326, 0.55, 229, 7.2, 0.27],
    [317, 365, -0.81, 227, 8.5, 1.15],
    [320, 625, 0.06, 221, 7.6, 2.93],
    [493, 196, 0.35, 239, 7.7, 4.2],
    [551, 393, 0.03, 231, 8.1, 1.88],
    [556, 623, 0.42, 217, 7.8, 3.25],
    [768, 405, 0.97, 230, 7.1, 5.01],
    [776, 174, -0.22, 216, 8.2, 4.47],
    [991, 562, -1.08, 231, 8.4, 3.63],
  ];
  const gasSwing = Math.PI / 8; // 22.5° to either side; never a full rotation
  let gasBeamSprites, gasMask, gasMaskCtx;
  function gasBeamTexture() {
    if (gasBeamSprites) return gasBeamSprites;
    // Paint each softened footprint once. Two versions use the same falloff
    // for cutting a window in the darkness and tinting the revealed water.
    const width = 256,
      height = 152,
      mid = height / 2,
      halfAngle = 0.28;
    const smooth = (x) => {
      const t = Math.max(0, Math.min(1, x));
      return t * t * (3 - 2 * t);
    };
    const sprite = (rgb) => {
      const image = document.createElement("canvas");
      image.width = width;
      image.height = height;
      const ctx = image.getContext("2d"),
        pixels = ctx.createImageData(width, height);
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const dx = x + 0.5,
            dy = y + 0.5 - mid,
            r = Math.hypot(dx, dy) / width;
          const edge = 1 - smooth((Math.abs(Math.atan2(dy, dx)) - 0.13) / (halfAngle - 0.13));
          const length = 1 - smooth((r - 0.22) / 0.78);
          const i = 4 * (y * width + x);
          pixels.data[i] = rgb[0];
          pixels.data[i + 1] = rgb[1];
          pixels.data[i + 2] = rgb[2];
          pixels.data[i + 3] = Math.round(255 * edge * length);
        }
      ctx.putImageData(pixels, 0, 0);
      return image;
    };
    return (gasBeamSprites = [sprite([0, 0, 0]), sprite([244, 186, 104])]);
  }
  function gasCast(ctx, sprite, x, y, heading, reach) {
    const height = (reach * sprite.height) / sprite.width;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(heading);
    ctx.drawImage(sprite, 0, -height / 2, reach, height);
    ctx.restore();
  }
  function gasCircle(ctx, x, y, core, edge, color) {
    const glow = ctx.createRadialGradient(x, y, core, x, y, edge);
    glow.addColorStop(0, color);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(x - edge, y - edge, 2 * edge, 2 * edge);
  }
  function gasLantern(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#071319";
    ctx.beginPath();
    ctx.ellipse(0, 7, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#d2a262";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 7, 12, 4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#2b211a";
    ctx.fillRect(-2, -1, 4, 9);
    ctx.fillStyle = "#1b2526";
    ctx.fillRect(-5, -11, 10, 12);
    ctx.fillStyle = "#ffdda3";
    ctx.fillRect(-3, -9, 6, 7);
    ctx.strokeStyle = "#64523a";
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.lineTo(0, -15);
    ctx.lineTo(6, -11);
    ctx.moveTo(0, -10);
    ctx.lineTo(0, -1);
    ctx.stroke();
    ctx.strokeStyle = "rgba(240,183,96,.45)";
    ctx.beginPath();
    ctx.moveTo(-5, 13);
    ctx.lineTo(4, 13);
    ctx.moveTo(-2, 16);
    ctx.lineTo(3, 16);
    ctx.stroke();
    ctx.restore();
  }
  function gasBasinLights(ctx, run, lamps = gasLamps) {
    const now = k.matches ? 0 : run.t; // keep the lamp aim still on pause and during the receipt fade
    const visible = [];
    for (const [x, y, heading, reach, period, phase] of lamps) {
      if (!owIn(x, y, reach)) continue;
      const angle = heading + (k.matches ? 0 : Math.sin((now * Math.PI * 2) / period + phase) * gasSwing);
      visible.push([x, y, angle, reach]);
    }
    const [beamMask, beamTint] = gasBeamTexture();
    // Render the darkness to a separate, low-resolution mask. Reveals combine
    // there, so overlapping beams don't erase boats or terrain from the chart.
    if (!gasMask) {
      gasMask = document.createElement("canvas");
      gasMaskCtx = gasMask.getContext("2d");
    }
    const width = Math.ceil(l / 2),
      height = Math.ceil(d / 2),
      g = gasMaskCtx;
    if (gasMask.width !== width || gasMask.height !== height) {
      gasMask.width = width;
      gasMask.height = height;
    }
    g.resetTransform();
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, width, height);
    g.fillStyle = "rgba(4,9,18,.955)";
    g.fillRect(0, 0, width, height);
    g.globalCompositeOperation = "destination-out";
    g.setTransform(width / l, 0, 0, height / d, (-c * width) / l, (-h * height) / d);
    for (const [x, y, angle, reach] of visible) {
      gasCast(g, beamMask, x, y - 6, angle, reach);
      gasCircle(g, x, y - 6, 6, 45, "rgba(0,0,0,.92)");
    }
    const dock = run.map.docks[0];
    if (owIn(dock.x, dock.y, 103)) gasCircle(g, dock.x, dock.y, 42, 103, "rgba(0,0,0,.88)");
    gasCircle(g, run.b.x, run.b.y, 54, 145, "#000");
    ctx.drawImage(gasMask, c, h, l, d);
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = 0.19;
    for (const [x, y, angle, reach] of visible) gasCast(ctx, beamTint, x, y - 6, angle, reach);
    ctx.globalAlpha = 1;
    for (const [x, y] of visible) {
      if (!owIn(x, y, 48)) continue;
      gasCircle(ctx, x, y - 6, 2, 36, "rgba(244,170,80,.39)");
    }
    ctx.globalCompositeOperation = "source-over";
    for (const [x, y] of visible) if (owIn(x, y, 18)) gasLantern(ctx, x, y);
  }

  /* ---- sharks (engine: OW_SHARKS) ------------------------------------------------------------ */
  function owSharkWarning(ctx, shark, time) {
    const p = 0.5 + 0.5 * Math.sin(time * 10),
      fs = 1.75;
    const fx = shark.x + Math.cos(shark.a) * 3,
      fy = shark.y + Math.sin(shark.a) * 3;
    ctx.strokeStyle = "rgba(255,96,72," + (0.45 + 0.35 * p).toFixed(2) + ")";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(shark.x, shark.y, 32 + 5 * p, 0, 6.2832);
    ctx.stroke();
    ctx.font = "bold 17px ui-monospace,monospace";
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(20,10,8,.8)";
    ctx.strokeText("!", fx, fy - 20 * fs);
    ctx.fillStyle = "#ff7a5c";
    ctx.fillText("!", fx, fy - 20 * fs);
  }
  function owMazeWarnings(ctx, time, run) {
    for (const shark of run.sharks || []) {
      if (shark.mode !== "chase" || !owIn(shark.x, shark.y, 34)) continue;
      // Alert at chase distance; don't mark sharks across the harbour.
      const distance = Math.hypot(shark.x - run.b.x, shark.y - run.b.y);
      if (distance >= 175) continue;
      ctx.globalAlpha = Math.min(1, (175 - distance) / 25);
      owSharkWarning(ctx, shark, time);
    }
    ctx.globalAlpha = 1;
  }
  function owSharkBody(ctx, shark, time) {
    const chase = shark.mode === "chase";
    const stroke = Math.sin(time * (chase ? 9.5 : 5.8) + shark.i * 2.2),
      swish = stroke * (chase ? 3.9 : 2.6);
    const a = shark.a,
      forwardX = Math.cos(a),
      forwardY = Math.sin(a);
    ctx.save();
    ctx.translate(shark.x, shark.y);
    ctx.rotate(a);
    ctx.scale(chase ? 1.1 : 1.04, chase ? 1.1 : 1.04);

    // Submerged back, with one smoothly tapered caudal peduncle and forked tail.
    const shadow = ctx.createRadialGradient(0, 0, 6, 0, 0, 30);
    shadow.addColorStop(0, "rgba(7,20,29,.21)");
    shadow.addColorStop(1, "rgba(7,20,29,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(1, 2, 32, 13, 0.02, 0, Math.PI * 2);
    ctx.fill();
    const skin = ctx.createLinearGradient(0, -11, 0, 12);
    skin.addColorStop(0, "rgba(90,122,123,.32)");
    skin.addColorStop(0.43, "rgba(47,76,83,.49)");
    skin.addColorStop(1, "rgba(9,26,35,.55)");
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(30, 0);
    ctx.bezierCurveTo(29, -4, 20, -8, 10, -9);
    ctx.bezierCurveTo(-1, -10, -14, -6, -23, -2.6 + swish * 0.32);
    ctx.bezierCurveTo(-31, -3.2 + swish * 0.57, -36, -8 + swish, -42, -10 + swish);
    ctx.bezierCurveTo(-39, -5 + swish, -36, -1.7 + swish, -34, -0.2 + swish);
    ctx.bezierCurveTo(-36, 3 + swish, -39, 7 + swish, -41, 12 + swish);
    ctx.bezierCurveTo(-34, 10 + swish, -29, 5 + swish * 0.6, -23, 2.4 + swish * 0.32);
    ctx.bezierCurveTo(-13, 5.7, -1, 9, 10, 8.3);
    ctx.bezierCurveTo(21, 7.8, 28, 4.2, 30, 0);
    ctx.fill();

    // Surface displacement flows back from the dorsal; thin, continuous and
    // softly tapered, rather than drawing a white X across the silhouette.
    const wake = ctx.createLinearGradient(-32, 0, 14, 0);
    wake.addColorStop(0, "rgba(213,235,229,0)");
    wake.addColorStop(0.37, "rgba(213,235,229,.11)");
    wake.addColorStop(0.72, "rgba(213,235,229," + (chase ? 0.48 : 0.33) + ")");
    wake.addColorStop(1, "rgba(213,235,229,0)");
    ctx.strokeStyle = wake;
    ctx.lineWidth = chase ? 1.25 : 1.03;
    ctx.beginPath();
    ctx.moveTo(12, -1);
    ctx.bezierCurveTo(3, -2, -9, -3.3, -16, -5.4);
    ctx.quadraticCurveTo(-25, -7.6, -32, -8.5 + stroke);
    ctx.moveTo(9, 1.2);
    ctx.bezierCurveTo(2, 2, -8, 3, -15, 5.5);
    ctx.quadraticCurveTo(-23, 8.2, -27, 8.7 + stroke * 0.7);
    ctx.stroke();
    ctx.strokeStyle = "rgba(214,235,225," + (0.24 + 0.06 * stroke) + ")";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(7, -2.7);
    ctx.quadraticCurveTo(10, -1.8, 12.6, -1.4);
    ctx.stroke();
    ctx.restore();

    // Fore/aft follows the body, but lift projects toward screen-up, so the
    // single swept dorsal stays attached and reads as three-dimensional.
    const liftX = 0.12 + 0.36 * Math.abs(forwardY),
      size = chase ? 1.08 : 1;
    const p = (fore, lift) => [(forwardX * fore + liftX * lift) * size, (forwardY * fore - lift) * size];
    ctx.save();
    ctx.translate(shark.x + forwardX * 3, shark.y + forwardY * 3);
    const finFace = ctx.createLinearGradient(...p(0, 17.5), ...p(0, 0));
    finFace.addColorStop(0, "#7f9698");
    finFace.addColorStop(0.45, "#526e74");
    finFace.addColorStop(1, "#253d46");
    ctx.fillStyle = finFace;
    ctx.beginPath();
    ctx.moveTo(...p(-12, 0));
    ctx.bezierCurveTo(...p(-8, 3), ...p(-6, 10), ...p(-9, 16.7));
    ctx.quadraticCurveTo(...p(-9.6, 18.6), ...p(-7, 17.7));
    ctx.bezierCurveTo(...p(-2, 16.1), ...p(2.8, 7.6), ...p(9, 1));
    ctx.quadraticCurveTo(...p(2, -1.8), ...p(-12, 0));
    ctx.fill();
    ctx.strokeStyle = "rgba(198,216,204,.36)";
    ctx.lineWidth = 0.87;
    ctx.beginPath();
    ctx.moveTo(...p(-6.6, 17.1));
    ctx.bezierCurveTo(...p(-1.7, 15.4), ...p(2, 8.1), ...p(6.1, 3.6));
    ctx.stroke();
    ctx.strokeStyle = "rgba(8,29,38,.48)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(...p(-11, 0.1));
    ctx.quadraticCurveTo(...p(-3, -0.9), ...p(5.2, 0.4));
    ctx.stroke();
    ctx.restore();
  }
  function owSharks(ctx, time, run) {
    const list = run && run.sharks;
    if (!list || !list.length) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const shark of list) {
      if (!owIn(shark.x, shark.y, 90)) continue;
      owSharkBody(ctx, shark, time);
      if (shark.mode === "chase" && run.map.id !== "maze") owSharkWarning(ctx, shark, time);
    }
    ctx.restore();
  }
  function owSky(ctx, time, run) {
    const sky = owTheme().sky;
    if (!sky) return;
    ctx.save();
    ctx.lineCap = "round";
    if (sky === "snow") {
      for (let n = 0; n < 130; n++) {
        const r1 = owHash(n),
          r2 = owHash(n + 999),
          r3 = owHash(n + 4242);
        const x = c + ((((r1 * l + time * (10 + r3 * 14) + Math.sin(time * 0.8 + n) * 12) % l) + l) % l),
          y = h + ((((r2 * d + time * (24 + r3 * 20)) % d) + d) % d);
        ctx.fillStyle = "rgba(255,255,255," + (0.55 + r3 * 0.4).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(x, y, 0.9 + r3 * 1.6, 0, 6.28);
        ctx.fill();
      }
    } else if (sky === "rain") {
      ctx.fillStyle = "rgba(8,20,28,.12)";
      ctx.fillRect(c, h, l, d);
      ctx.strokeStyle = "rgba(200,220,230,.35)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let n = 0; n < 170; n++) {
        const r1 = owHash(n),
          r2 = owHash(n + 77),
          sp = 520 + r2 * 260;
        const x = c + ((((r1 * l - time * sp * 0.32) % l) + l) % l),
          y = h + ((((r2 * d + time * sp) % d) + d) % d);
        ctx.moveTo(x, y);
        ctx.lineTo(x - 5, y + 15);
      }
      ctx.stroke();
      for (let n = 0; n < 26; n++) {
        const life = (time * 1.4 + owHash(n + 300) * 7) % 1,
          cell = Math.floor(time * 1.4 + owHash(n + 300) * 7);
        const x = c + owHash(n * 31 + cell) * l,
          y = h + owHash(n * 17 + cell + 5) * d;
        ctx.strokeStyle = "rgba(210,230,236," + ((1 - life) * 0.4).toFixed(3) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(x, y, 2 + life * 9, 1 + life * 4.5, 0, 0, 6.28);
        ctx.stroke();
      }
    } else if (sky === "fog") {
      if (!owFogSprite) {
        owFogSprite = document.createElement("canvas");
        owFogSprite.width = owFogSprite.height = 128;
        const g = owFogSprite.getContext("2d"),
          gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        gr.addColorStop(0, "rgba(226,234,232,1)");
        gr.addColorStop(0.55, "rgba(226,234,232,.45)");
        gr.addColorStop(1, "rgba(226,234,232,0)");
        g.fillStyle = gr;
        g.fillRect(0, 0, 128, 128);
      }
      const fogK = owTheme().fog || 1;
      ctx.fillStyle = "rgba(214,224,222," + (0.05 * fogK).toFixed(3) + ")";
      ctx.fillRect(c, h, l, d);
      for (const [x0, y0, r, a] of owScene().fog) {
        const x = ((((x0 + time * (5 + a * 5)) % (s.w + 600)) + s.w + 600) % (s.w + 600)) - 300,
          y = y0 + Math.sin(time * 0.1 + a * 8) * 20;
        if (!owIn(x, y, r)) continue;
        ctx.globalAlpha = (0.15 + a * 0.12) * fogK;
        ctx.drawImage(owFogSprite, x - r, y - r * 0.6, r * 2, r * 1.2);
      }
      ctx.globalAlpha = 1;
    } else if (sky === "embers") {
      for (const [x, y] of s.vents || []) {
        if (!owIn(x, y, 180)) continue;
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.3 + x);
        const gr = ctx.createRadialGradient(x, y, 0, x, y, 90);
        gr.addColorStop(0, "rgba(255,120,50," + (0.18 + 0.1 * pulse).toFixed(3) + ")");
        gr.addColorStop(1, "rgba(255,120,50,0)");
        ctx.fillStyle = gr;
        ctx.fillRect(x - 90, y - 90, 180, 180);
        for (let k = 0; k < 6; k++) {
          const p = (time * 0.16 + k / 6 + owHash(x + k) * 0.1) % 1,
            px = x + Math.sin(p * 5 + k) * 14 + p * 30,
            py = y - p * 120,
            r = 12 + p * 46;
          const sg = ctx.createRadialGradient(px, py, 0, px, py, r);
          sg.addColorStop(0, "rgba(232,232,228," + ((1 - p) * 0.32).toFixed(3) + ")");
          sg.addColorStop(1, "rgba(232,232,228,0)");
          ctx.fillStyle = sg;
          ctx.fillRect(px - r, py - r, 2 * r, 2 * r);
        }
      }
      for (let n = 0; n < 70; n++) {
        const r1 = owHash(n + 50),
          r2 = owHash(n + 150),
          r3 = owHash(n + 250);
        const x = c + ((((r1 * l + Math.sin(time * 0.7 + n) * 20 + time * 8) % l) + l) % l),
          y = h + ((((r2 * d - time * (16 + r3 * 26)) % d) + d) % d),
          f = 0.5 + 0.5 * Math.sin(time * 6 + n * 3);
        ctx.fillStyle =
          "rgba(255," + Math.round(140 + 80 * f) + ",70," + (0.35 + 0.5 * f * r3).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(x, y, 0.8 + r3 * 1.4, 0, 6.28);
        ctx.fill();
      }
    } else if (sky === "night") {
      gasBasinLights(ctx, run);
    } else if (sky === "dusk") {
      const gr = ctx.createLinearGradient(c, h, c, h + d);
      gr.addColorStop(0, "rgba(120,70,140,.16)");
      gr.addColorStop(1, "rgba(255,140,80,.12)");
      ctx.fillStyle = gr;
      ctx.fillRect(c, h, l, d);
      owLights(ctx, run, 0.24, "#14102a");
    } else if (sky === "aurora") {
      owLights(ctx, run, 0.34, "#06121f");
      ctx.globalCompositeOperation = "lighter";
      for (let b = 0; b < 3; b++) {
        const base = h + d * (0.18 + b * 0.3),
          amp = 26 + b * 12,
          ph = time * (0.12 + b * 0.05) + b * 2;
        const gr = ctx.createLinearGradient(c, 0, c + l, 0);
        gr.addColorStop(0, "rgba(80,255,170,0)");
        gr.addColorStop(0.3, "rgba(80,255,170," + (0.08 + 0.04 * Math.sin(time * 0.4 + b)).toFixed(3) + ")");
        gr.addColorStop(0.65, "rgba(150,120,255,.07)");
        gr.addColorStop(1, "rgba(150,120,255,0)");
        ctx.strokeStyle = gr;
        ctx.lineWidth = 46 - b * 10;
        ctx.beginPath();
        for (let x = 0; x <= l; x += 24) {
          const y = base + Math.sin(x / 170 + ph) * amp + Math.sin(x / 61 + ph * 1.7) * amp * 0.3;
          x ? ctx.lineTo(c + x, y) : ctx.moveTo(c, y);
        }
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      for (let n = 0; n < 40; n++) {
        const x = c + owHash(n + 700) * l,
          y = h + owHash(n + 800) * d,
          tw = 0.5 + 0.5 * Math.sin(time * 2 + n * 5);
        ctx.fillStyle = "rgba(220,255,240," + (0.25 * tw).toFixed(3) + ")";
        ctx.fillRect(x, y, 1.4, 1.4);
      }
    }
    if (s.id === "maze") {
      gasBasinLights(ctx, run, mazeLamps);
      owMazeWarnings(ctx, time, run);
    }
    ctx.restore();
  }

  /* Towline play, "Living Buoys" art pass, version 1.
   * This layer decorates the harbour chart.
   * - Channel buoys are no longer baked into the chart picture. Each frame draws them
   *   live: they bob and lean in the swell, push out ripple rings, cast a shadow and a
   *   wavering reflection, and their top lamp gives a slow blink.
   * - The square chart grid, the "+" survey crosses and the hard double frame round
   *   the chart are gone. The chart edge now fades into deeper water instead.
   * - Small sun glints flicker over open water.
   * With prefers-reduced-motion the buoys, rings and glints hold still.
   */
  const swlBuoys = [];
  /* One buoy, base of the hull at (x, y), as the old baked buoy sat. */
  function swlBuoy(ctx, x, y, time, idx) {
    const ph = idx * 2.37 + x * 0.013 + y * 0.007,
      bob = Math.sin(time * 1.85 + ph) * 1.5,
      tilt = Math.sin(time * 1.25 + ph * 1.7) * 0.11 + Math.sin(time * 2.6 + ph) * 0.035,
      wy = y + 5;
    ctx.save();
    /* shadow on the water, down and to the right */
    ctx.fillStyle = "rgba(4,24,28,.26)";
    ctx.beginPath();
    ctx.ellipse(x + 6, wy + 4, 15, 5.5, 0.15, 0, 6.2832);
    ctx.fill();
    /* ripple rings rolling off the hull */
    for (let k = 0; k < 2; k++) {
      const ring = (time * 0.33 + ph * 0.11 + k * 0.5) % 1,
        alpha = (1 - ring) * Math.min(1, ring * 6) * 0.36;
      ctx.strokeStyle = "rgba(214,236,220," + alpha.toFixed(3) + ")";
      ctx.lineWidth = 1.5 - ring * 0.9;
      ctx.beginPath();
      ctx.ellipse(x, wy, 12 + ring * 17, 5.5 + ring * 7.5, 0, 0, 6.2832);
      ctx.stroke();
    }
    /* wavering reflection of the red hull */
    for (let j = 0; j < 3; j++) {
      const sway = Math.sin(time * 3.1 + ph + j * 1.3) * 1.6 - tilt * 10;
      ctx.strokeStyle = "rgba(236,134,82," + (0.24 - j * 0.065).toFixed(3) + ")";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x - 7 + j * 1.5 + sway, wy + 5 + j * 3.2);
      ctx.lineTo(x + 7 - j * 1.5 + sway, wy + 5 + j * 3.2);
      ctx.stroke();
    }
    /* dark water where the hull sits */
    ctx.fillStyle = "#2d6862";
    ctx.beginPath();
    ctx.ellipse(x, wy + bob * 0.25, 12.5, 5.6, 0, 0, 6.2832);
    ctx.fill();
    /* the buoy itself, pivoting about its waterline */
    ctx.translate(x, wy + bob * 0.6);
    ctx.rotate(tilt);
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1b3532";
    ctx.lineWidth = 1.6;
    ctx.fillStyle = "#9f422b";
    ctx.beginPath();
    ctx.moveTo(-11, -1);
    ctx.lineTo(11, -1);
    ctx.lineTo(8, 4);
    ctx.lineTo(-8, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const body = ctx.createLinearGradient(-8, 0, 8, 0);
    body.addColorStop(0, "#f6a26c");
    body.addColorStop(0.45, "#ec8652");
    body.addColorStop(1, "#bf5531");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-8, -1);
    ctx.lineTo(-4, -20);
    ctx.lineTo(4, -20);
    ctx.lineTo(8, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#fce9b4";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-6.6, -8);
    ctx.lineTo(6.6, -8);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,236,200,.55)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-5.3, -3);
    ctx.lineTo(-2.9, -17);
    ctx.stroke();
    ctx.fillStyle = "#ec8652";
    ctx.strokeStyle = "#1b3532";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, -20.5, 5, 2.6, 0, 0, 6.2832);
    ctx.fill();
    ctx.stroke();
    /* lamp: a slow blink, each buoy on its own beat */
    const blink = Math.max(0, Math.sin(time * 1.6 + ph * 3.1));
    const lit = time ? Math.pow(blink, 6) : 0;
    if (lit > 0.02) {
      const glow = ctx.createRadialGradient(0, -25, 0, 0, -25, 11);
      glow.addColorStop(0, "rgba(255,226,150," + (0.55 * lit).toFixed(3) + ")");
      glow.addColorStop(1, "rgba(255,226,150,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(-11, -36, 22, 22);
    }
    ctx.fillStyle =
      lit > 0.02 ? "rgb(255," + Math.round(214 + 30 * lit) + "," + Math.round(140 + 60 * lit) + ")" : "#d9b77a";
    ctx.strokeStyle = "#1b3532";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, -24.5, 2.2, 0, 6.2832);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    /* foam lip in front of the hull, drawn over its base so it sits in the water */
    ctx.save();
    ctx.strokeStyle = "rgba(222,238,222,.72)";
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.ellipse(x, wy + bob * 0.35 + 0.5, 11.5 + Math.sin(time * 2.2 + ph) * 0.8, 4.8, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.restore();
  }
  function swlBuoysDraw(ctx, time) {
    for (let n = 0; n < swlBuoys.length; n++) {
      const [x, y] = swlBuoys[n];
      if (x < c - 40 || x > c + l + 40 || y < h - 40 || y > h + d + 40) continue;
      swlBuoy(ctx, x, y, time, n);
    }
  }
  /* Sun glints: brief sparkles on fixed spots of open water. */
  function swlGlints(ctx, time) {
    if (!time) return;
    const cell = 58,
      x0 = Math.floor(c / cell),
      y0 = Math.floor(h / cell),
      x1 = Math.ceil((c + l) / cell),
      y1 = Math.ceil((h + d) / cell);
    ctx.save();
    ctx.lineCap = "round";
    for (let gx = x0; gx <= x1; gx++)
      for (let gy = y0; gy <= y1; gy++) {
        let k = Math.imul(gx, 73856093) ^ Math.imul(gy, 19349663);
        k = Math.imul(k ^ (k >>> 13), 1274126177);
        const r1 = ((k >>> 0) % 1000) / 1000;
        if (r1 > 0.42 * owGlint()) continue;
        const r2 = ((k >>> 10) % 1000) / 1000,
          r3 = ((k >>> 20) % 1000) / 1000;
        const a = Math.sin(time * (0.7 + r2 * 0.9) + r3 * 40);
        if (a < 0.9) continue;
        const lit = (a - 0.9) * 10,
          x = (gx + r2) * cell,
          y = (gy + r3) * cell,
          len = 2 + r1 * 7;
        if (s.rocks.some(([rx, ry, rr]) => (x - rx) ** 2 + (y - ry) ** 2 < (rr + 14) ** 2)) continue;
        ctx.strokeStyle = "rgba(240,248,226," + (0.5 * lit).toFixed(3) + ")";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(x - len, y);
        ctx.lineTo(x + len, y);
        ctx.stroke();
      }
    ctx.restore();
  }
  /* The chart edge fades into deeper water instead of a drawn frame. */
  function swlEdge(ctx, w, ht) {
    const band = Math.min(90, w * 0.08, ht * 0.1);
    const sides = [
      [0, 0, band, 0, 0, 0, band, ht],
      [w, 0, w - band, 0, w - band, 0, band, ht],
      [0, 0, 0, band, 0, 0, w, band],
      [0, ht, 0, ht - band, 0, ht - band, w, band],
    ];
    ctx.save();
    for (const [x0, y0, x1, y1, rx, ry, rw, rh] of sides) {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, "rgba(3,20,26,.42)");
      g.addColorStop(1, "rgba(3,20,26,0)");
      ctx.fillStyle = g;
      ctx.fillRect(rx, ry, rw, rh);
    }
    ctx.restore();
  }

  /* Towline play, "Stone and Swell" art pass, version 1.
   * This layer decorates the water and rocks.
   * The cached harbour art is split in two: open water (swlWater) and everything that
   * sits on the water (rocks, docks, buoys: the original art canvas). Each frame draws
   * the water, then a slow moving swell and surf, then the rocks on top, so the sea
   * moves around the stones instead of the whole chart reading as one flat picture.
   * Rocks also get light and shadow, grain, lichen, a wet waterline and per-stone tints.
   * With prefers-reduced-motion the swell and surf hold still.
   * The helpers below are called from a handful of spots in the minified code that follows.
   */
  let swlWater = null,
    swlTiles = null;
  const SWL_TINT = ["#8a6a48", "#4f6e6c", "#77744f", "#5a4a40", "#6b7f70"];
  /* Static depth: broad darker patches and deeper water toward the chart edges. */
  function swlDepth(ctx, w, ht) {
    const rnd = G(w * 3 + 7, ht * 5 + 11),
      patches = Math.ceil((w * ht) / 52000) + 4;
    for (let k = 0; k < patches; k++) {
      const x = rnd() * w,
        y = rnd() * ht,
        rad = 110 + rnd() * 260;
      let dark = rnd() < 0.68;
      if (dark && s.docks.some((dock) => Math.hypot(dock.x - x, dock.y - y) < rad + 90)) dark = false;
      const col = dark ? "5,26,33" : "132,182,158",
        alpha = dark ? 0.14 + rnd() * 0.14 : 0.05 + rnd() * 0.05;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
      grad.addColorStop(0, "rgba(" + col + "," + alpha.toFixed(3) + ")");
      grad.addColorStop(1, "rgba(" + col + ",0)");
      ctx.fillStyle = grad;
      ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    const edge = ctx.createRadialGradient(
      w / 2,
      ht / 2,
      Math.min(w, ht) * 0.3,
      w / 2,
      ht / 2,
      Math.hypot(w, ht) * 0.62,
    );
    edge.addColorStop(0, "rgba(4,22,28,0)");
    edge.addColorStop(1, "rgba(4,22,28,.34)");
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, ht);
  }
  /* Seat each stone in the water: a pale submerged shelf and a shadow falling into deeper water. */
  function swlSeat(ctx, rocks) {
    for (const [x, y, rad] of rocks) {
      const grad = ctx.createRadialGradient(x, y, rad * 0.85, x, y, rad * 1.45);
      grad.addColorStop(0, "rgba(170,196,160,.2)");
      grad.addColorStop(1, "rgba(170,196,160,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, rad * 1.45, 0, 6.2832);
      ctx.fill();
    }
    for (const [x, y, rad] of rocks) {
      const sx = x + rad * 0.16,
        sy = y + rad * 0.3,
        grad = ctx.createRadialGradient(sx, sy, rad * 0.5, sx, sy, rad * 1.3);
      grad.addColorStop(0, "rgba(6,28,32,.42)");
      grad.addColorStop(1, "rgba(6,28,32,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, rad * 1.3, 0, 6.2832);
      ctx.fill();
    }
  }
  /* Called just before the rocks are drawn: keep the water so far as its own layer. */
  function swlSplit() {
    const w = r.width,
      ht = r.height;
    swlSeat(i, s.rocks);
    swlWater = swlWater || document.createElement("canvas");
    swlWater.width = w;
    swlWater.height = ht;
    swlWater.getContext("2d").drawImage(r, 0, 0);
    i.clearRect(0, 0, w, ht);
    swlBuoys.length = 0;
  }
  /* Inside one rock's outline, in its 100 x 100 drawing space: tint, light, grain, lichen, wet edge. */
  function swlRockSkin(ctx, x, y, rad, seed, idx) {
    const rnd = G(x * 7 + idx, y * 11 + 3),
      fleck = 50 / rad;
    ctx.save();
    ctx.globalAlpha = 0.06 + rnd() * 0.1;
    ctx.fillStyle = SWL_TINT[Math.floor(rnd() * SWL_TINT.length)];
    ctx.fillRect(-55, -55, 110, 110);
    ctx.globalAlpha = 1;
    const light = ctx.createLinearGradient(-38, -46, 34, 44);
    light.addColorStop(0, "rgba(255,244,214,.32)");
    light.addColorStop(0.42, "rgba(255,244,214,0)");
    light.addColorStop(0.62, "rgba(12,30,34,0)");
    light.addColorStop(1, "rgba(12,30,34,.3)");
    ctx.fillStyle = light;
    ctx.fillRect(-55, -55, 110, 110);
    for (let k = 26 + Math.floor(rad * 0.9); k > 0; k--) {
      const px = (rnd() * 2 - 1) * 48,
        py = (rnd() * 2 - 1) * 48,
        size = (0.6 + rnd() * 1.6) * fleck;
      ctx.fillStyle = rnd() < 0.55 ? "rgba(24,36,36,.3)" : "rgba(255,240,205,.26)";
      ctx.beginPath();
      ctx.arc(px, py, size, 0, 6.2832);
      ctx.fill();
    }
    if (seed > 0.45)
      for (let p = 2 + Math.floor(rnd() * 3); p > 0; p--) {
        const cx = -30 + rnd() * 40,
          cy = -36 + rnd() * 26;
        for (let k = 0; k < 14; k++) {
          ctx.fillStyle = k % 3 ? "rgba(166,176,92,.42)" : "rgba(204,190,110,.38)";
          ctx.beginPath();
          ctx.arc(cx + (rnd() - 0.5) * 12, cy + (rnd() - 0.5) * 8, (0.8 + rnd() * 1.8) * fleck, 0, 6.2832);
          ctx.fill();
        }
      }
    owRockExtra(ctx, rnd, fleck, seed);
    const wet = ctx.createRadialGradient(-4, -12, 28, -4, -12, 60);
    wet.addColorStop(0, "rgba(14,34,38,0)");
    wet.addColorStop(0.72, "rgba(14,34,38,.1)");
    wet.addColorStop(1, "rgba(14,34,38,.42)");
    ctx.fillStyle = wet;
    ctx.fillRect(-55, -55, 110, 110);
    ctx.restore();
  }
  /* Two small repeating textures, made once: thin light ripples and soft dark/light swell patches. */
  function swlMakeTiles(ctx) {
    const rnd = G(91, 17),
      size = 256,
      tau = 6.2832;
    const ripple = document.createElement("canvas");
    ripple.width = ripple.height = size;
    const rc = ripple.getContext("2d");
    rc.lineCap = "round";
    for (let j = 0; j < 11; j++) {
      const y0 = rnd() * size,
        amp = 3 + rnd() * 7,
        k1 = 1 + Math.floor(rnd() * 3),
        k2 = 2 + Math.floor(rnd() * 3),
        p1 = rnd() * tau,
        p2 = rnd() * tau;
      rc.strokeStyle = "rgba(226,244,228," + (0.35 + rnd() * 0.4).toFixed(2) + ")";
      rc.lineWidth = 0.8 + rnd() * 1.4;
      for (const off of [-size, 0, size]) {
        rc.beginPath();
        for (let x = 0; x <= size; x += 8) {
          const yy =
            y0 +
            off +
            amp * Math.sin((x / size) * tau * k1 + p1) +
            amp * 0.5 * Math.sin((x / size) * tau * k2 + p2);
          x ? rc.lineTo(x, yy) : rc.moveTo(x, yy);
        }
        rc.stroke();
      }
    }
    const patch = document.createElement("canvas");
    patch.width = patch.height = size;
    const pc = patch.getContext("2d");
    for (let j = 0; j < 9; j++) {
      const x = rnd() * size,
        y = rnd() * size,
        rad = 40 + rnd() * 70,
        dark = j % 3 !== 0,
        col = dark ? "4,24,30" : "170,210,190";
      for (const ox of [-size, 0, size])
        for (const oy of [-size, 0, size]) {
          const grad = pc.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
          grad.addColorStop(0, "rgba(" + col + "," + (dark ? 0.55 : 0.35) + ")");
          grad.addColorStop(1, "rgba(" + col + ",0)");
          pc.fillStyle = grad;
          pc.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
        }
    }
    return { ripple: ctx.createPattern(ripple, "repeat"), patch: ctx.createPattern(patch, "repeat") };
  }
  /* Moving swell over the visible water, anchored to the world so it pans with the chart. */
  function swlSwell(ctx, time) {
    // Only the three faint scrolling textures use a smaller surface. Preserve
    // the original world transforms, full-resolution shores, sprites and HUD.
    if (s.id !== "cinder") return paintSwell(ctx, time);
    const layer = (swellLayer ||= document.createElement("canvas"));
    const width = Math.ceil(l * 0.55),
      height = Math.ceil(d * 0.55);
    if (layer.width !== width || layer.height !== height) {
      layer.width = width;
      layer.height = height;
    }
    const g = layer.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, width, height);
    g.scale(width / l, height / d);
    g.translate(-c, -h);
    paintSwell(g, time);
    ctx.drawImage(layer, c, h, l, d);
  }
  let swellLayer;
  function paintSwell(ctx, time) {
    swlTiles = swlTiles || swlMakeTiles(ctx);
    const { ripple, patch } = swlTiles;
    if (!ripple || !ripple.setTransform || typeof DOMMatrix !== "function") return;
    ctx.save();
    patch.setTransform(
      new DOMMatrix()
        .translate(time * 3.2, time * 1.4)
        .rotate(12)
        .scale(3.4),
    );
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = patch;
    ctx.fillRect(c, h, l, d);
    ripple.setTransform(
      new DOMMatrix()
        .translate(time * 6, time * 2.5)
        .rotate(-9)
        .scale(1.15),
    );
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = ripple;
    ctx.fillRect(c, h, l, d);
    ripple.setTransform(
      new DOMMatrix()
        .translate(-time * 4.5, time * 3.5)
        .rotate(27)
        .scale(1.75),
    );
    ctx.globalAlpha = 0.045;
    ctx.fillRect(c, h, l, d);
    ctx.restore();
  }
  /* Surf: churned white water hugging each visible stone, and swell rings rolling off it.
   * Drawn under the rock layer, so the stones themselves hide the inner half. */
  function swlSurf(ctx, time, rocks) {
    ctx.save();
    ctx.lineCap = "round";
    for (let idx = 0; idx < rocks.length; idx++) {
      const [x, y, rad] = rocks[idx];
      if (x + rad + 30 < c || x - rad - 30 > c + l || y + rad + 30 < h || y - rad - 30 > h + d) continue;
      const ph = idx * 1.7 + x * 0.01;
      ctx.setLineDash([3 + rad * 0.16, 5 + rad * 0.08, 1.5, 6]);
      ctx.lineDashOffset = -time * (5 + (idx % 3) * 2.5);
      ctx.strokeStyle = "rgba(232,242,222," + (0.55 + 0.2 * Math.sin(time * 1.7 + ph)).toFixed(3) + ")";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(x, y, rad + 3 + 1.4 * Math.sin(time * 1.3 + ph), 0, 6.2832);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let k = 0; k < 2; k++) {
        const ring = (time * 0.22 + ph * 0.13 + k * 0.5) % 1,
          alpha = (1 - ring) * Math.min(1, ring * 5) * 0.32;
        ctx.strokeStyle = "rgba(206,228,210," + alpha.toFixed(3) + ")";
        ctx.lineWidth = 1.6 - ring;
        ctx.beginPath();
        ctx.arc(x + rad * 0.04, y + rad * 0.08, rad + 4 + ring * 18, 0, 6.2832);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  const e = window.Towline,
    { ROUND: t } = e,
    o = (e) => document.getElementById(e),
    n = o("water"),
    a = n.getContext("2d"),
    r = document.createElement("canvas"),
    i = r.getContext("2d");
  let s = e.MAPS.gale,
    l = s.w,
    d = s.h,
    c = 0,
    h = 0;
  const titleMenu = o("fairwind");
  let needsChartFrame = true;
  function f() {
    // Changing the water canvas size clears its pixels, even at the same dimensions.
    needsChartFrame = true;
    const t = n.getBoundingClientRect(),
      o = Math.max(1, t.width),
      r = Math.max(1, t.height),
      i = Math.max(
        o / s.w,
        r / s.h,
        s.expedition ? Math.max(o / 1040, r / 650) : "cutwater" === s.id && o < r ? r / e.MAPS.gale.h : 0,
      ),
      c = Math.min(2, window.devicePixelRatio || 1);
    (l = o / i),
      (d = r / i),
      (n.width = Math.round(o * c)),
      (n.height = Math.round(r * c)),
      a.setTransform(n.width / l, 0, 0, n.height / d, 0, 0);
  }
  f(), new ResizeObserver(f).observe(n);
  const u = "#fce9b4",
    p = "#a5c3a3",
    y = "#ec8652",
    g = "#1b3532",
    m = "#164c4b",
    k = matchMedia("(prefers-reduced-motion: reduce)"),
    b = "towline-gale-point-v1",
    x = "towline-first-helm-v1";
  let w = !1,
    S = !1,
    C = 0;
  try {
    w = "1" === localStorage.getItem(x);
  } catch {}
  function v(e) {
    (S = e), (C = 0), (o("tideLabel").textContent = e ? "MOORED" : "TIDE IN");
  }
  function M() {
    const e = Xe();
    return (
      (C = !e.brake && Math.hypot(e.x, e.y) > 0.22 ? C + 1 : 0),
      !(C < 6) &&
        (v(!1),
        (function () {
          w = !0;
          try {
            localStorage.setItem(x, "1");
          } catch {}
        })(),
        firstWatch?.sailing || _e("Under way. Sail alongside a crate to hook it.", 3),
        !0)
    );
  }
  const firstWatch = window.TowlineFirstWatch;
  const towSave = window.TowlineSaveGuard.open({ key: b, tutorialKey: x, inVoyage: () => "run" === fe.phase });
  let L = e.loadProgress(towSave.raw),
    T = null,
    E = null;
  towSave.bind(() => L);
  function B(reset = false) {
    towSave.save(reset);
  }
  function R(e = 330, t = 0.15, o = !1) {
    if (L.sound || o)
      try {
        T || (T = new (window.AudioContext || window.webkitAudioContext)()),
          "suspended" === T.state && T.resume().catch(() => {});
        const o = T.createOscillator(),
          n = T.createGain(),
          a = T.currentTime;
        (o.type = "triangle"),
          o.frequency.setValueAtTime(e, a),
          o.frequency.exponentialRampToValueAtTime(e * (e < 200 ? 0.61 : 1.33), a + t),
          n.gain.setValueAtTime(1e-4, a),
          n.gain.exponentialRampToValueAtTime(0.105, a + 0.013),
          n.gain.exponentialRampToValueAtTime(1e-4, a + t),
          o.connect(n),
          n.connect(T.destination),
          o.start(a),
          o.stop(a + t + 0.02);
      } catch {}
  }
  function P(e, t, o, n, a = 1.8) {
    e.beginPath(),
      t.forEach(([t, o], n) => (n ? e.lineTo(t, o) : e.moveTo(t, o))),
      e.closePath(),
      o && ((e.fillStyle = o), e.fill()),
      n && ((e.strokeStyle = n), (e.lineWidth = a), e.stroke());
  }
  function A(e, t, o, n = 1) {
    e.beginPath(),
      t.forEach(([t, o], n) => (n ? e.lineTo(t, o) : e.moveTo(t, o))),
      (e.strokeStyle = o),
      (e.lineWidth = n),
      e.stroke();
  }
  function D(e, t, o, n, a, r, i, s = 1) {
    e.beginPath(),
      e.ellipse(t, o, n, a, 0, 0, 2 * Math.PI),
      r && ((e.fillStyle = r), e.fill()),
      i && ((e.strokeStyle = i), (e.lineWidth = s), e.stroke());
  }
  let O = 17301;
  function N() {
    return (O = (Math.imul(1103515245, O) + 12345) >>> 0), O / 4294967296;
  }
  function W(e, t, o, n, a = {}) {
    e.save(),
      (e.font = a.font || "700 14px ui-monospace,monospace"),
      (e.textAlign = a.align || "left"),
      (e.textBaseline = "middle"),
      a.stroke && ((e.lineWidth = a.width || 4), (e.strokeStyle = a.stroke), e.strokeText(t, o, n)),
      (e.fillStyle = a.fill || u),
      e.fillText(t, o, n),
      e.restore();
  }
  function G(e, t) {
    let o = (Math.imul(0 | e, 374761393) ^ Math.imul(0 | t, 668265263)) >>> 0;
    return () => ((o = (Math.imul(o, 1664525) + 1013904223) >>> 0), o / 4294967296);
  }
  let I = [];
  const H = [
      {
        rim: "M-49 -7 L-42 -26 -23 -42 -7 -49 13 -46 21 -37 28 -39 42 -25 49 -6 47 9 41 13 41 23 27 41 9 48 -13 47 -31 38 -42 24 -41 16 -49 8 Z",
        cap: "M-49 -7 L-42 -26 -23 -42 -7 -49 13 -46 21 -37 28 -39 42 -25 32 -10 11 -5 5 5 -18 13 -36 9 -41 1 Z",
        sun: "M-49 -7 L-42 -26 -23 -42 -7 -49 13 -46 -14 -37 -21 -27 -34 -22 -39 -9 Z",
        split:
          "M42 -25 L32 -10 27 9 30 16 21 32 41 23 41 13 47 9 49 -6 Z M-49 -7 L-41 1 -36 9 -34 25 -41 16 -49 8 Z",
        edge: "M-36 9 L-18 13 5 5 11 -5 32 -10 M-18 13 L-14 26 -15 34",
        gleam: "M-34 6 L-19 9 -4 4 M-39 -25 L-25 -38",
        cleft: "M21 -37 L7 -27 -5 -26 -19 -13 -9 -26 -16 -29 -3 -29 Z",
      },
      {
        rim: "M-47 -17 L-30 -38 -17 -39 -11 -47 7 -49 28 -41 36 -30 36 -22 44 -20 49 1 44 20 29 38 12 44 6 49 -16 46 -32 37 -44 22 -49 8 Z",
        cap: "M-47 -17 L-30 -38 -17 -39 -11 -47 7 -49 28 -41 36 -30 22 -12 14 -10 5 4 -19 7 -30 -4 -39 -4 Z",
        sun: "M-47 -17 L-30 -38 -17 -39 -11 -47 7 -49 28 -41 0 -40 -9 -31 -23 -28 -36 -12 Z",
        split:
          "M36 -30 L22 -12 23 6 15 22 25 33 44 20 49 1 44 -20 36 -22 Z M-47 -17 L-39 -4 -30 -4 -34 13 -29 22 -44 17 -49 8 Z",
        edge: "M-39 -4 L-30 -4 -19 7 5 4 14 -10 22 -12 M5 4 L2 18 7 22 5 31",
        gleam: "M-24 -2 L-18 3 2 0 M-7 -44 L7 -46 17 -42",
        cleft: "M-17 -39 L-13 -24 5 -21 12 -15 4 -24 -9 -27 Z",
      },
      {
        rim: "M-48 -11 L-37 -33 -24 -42 0 -48 20 -45 24 -38 34 -35 46 -18 49 4 43 23 29 39 10 47 -11 49 -29 40 -38 27 -45 24 -49 8 Z",
        cap: "M-48 -11 L-37 -33 -24 -42 0 -48 20 -45 24 -38 34 -35 46 -18 31 -15 18 -1 -2 1 -12 13 -31 9 -47 0 Z",
        sun: "M-48 -11 L-37 -33 -24 -42 0 -48 20 -45 -14 -38 -22 -28 -29 -27 -40 -9 -47 0 Z",
        split:
          "M46 -18 L31 -15 18 -1 15 19 9 28 27 30 43 23 49 4 Z M-48 -11 L-47 0 -31 9 -28 26 -38 27 -45 24 -49 8 Z",
        edge: "M-31 9 L-12 13 -2 1 18 -1 31 -15 M-2 1 L0 12 -5 24",
        gleam: "M-28 5 L-14 8 -5 -2 M-33 -31 L-23 -38 -10 -41",
        cleft: "M24 -38 L16 -28 7 -27 -2 -17 -16 -14 -3 -20 4 -30 13 -30 Z",
      },
    ].map((e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [e, new Path2D(t)]))),
    $ = [
      ["#e1cfa6", "#b4ac91", "#837e72", "#535d5a"],
      ["#ccceb3", "#a4b0a0", "#747f7b", "#455e60"],
      ["#dcc8a3", "#baaa8f", "#907e6c", "#5d6259"],
    ];
  function F(e, t) {
    swlBuoys.push([e, t]);
  }
  function q(e) {
    const t = i,
      { x: o, y: n, r: a } = e,
      r = "east" === e.side,
      l = G(o, n);
    D(t, o, n, a, a, "#759f7931", null),
      t.setLineDash([7, 6]),
      D(t, o, n, a, a, null, "#e3cb89", 1.6),
      t.setLineDash([]),
      t.save(),
      r && (t.translate(s.w, 0), t.scale(-1, 1));
    const d = [
        [0, n - 86],
        [69, n - 86],
        [87, n - 68],
        [87, n + 53],
        [70, n + 73],
        [0, n + 73],
      ],
      c = [
        [0, n - 79],
        [66, n - 79],
        [80, n - 62],
        [80, n + 50],
        [66, n + 66],
        [0, n + 66],
      ],
      h = t.createLinearGradient(67, 0, 109, 0);
    h.addColorStop(0, "#092e35a0"),
      h.addColorStop(0.54, "#13383e64"),
      h.addColorStop(1, "#13383e00"),
      P(
        t,
        [
          [0, n - 81],
          [77, n - 81],
          [107, n - 58],
          [110, n + 51],
          [79, n + 84],
          [0, n + 83],
        ],
        h,
      );
    for (const e of [18, 71])
      for (const o of [n - 63, n + 55]) {
        const n = t.createLinearGradient(e, o, e + 22, o + 19);
        n.addColorStop(0, "#b3a37b49"),
          n.addColorStop(0.57, "#8a987061"),
          n.addColorStop(1, "#53786607"),
          P(
            t,
            [
              [e - 4, o - 4],
              [e + 5, o - 4],
              [e + 23, o + 17],
              [e + 15, o + 20],
            ],
            n,
          );
      }
    P(t, d, "#38534a", "#496d5d70", 1.4);
    for (let e = 0; e < 10; e++) {
      const t = n - 59 + 13 * e,
        o = 88 + 11 * l(),
        a = r ? s.w - o : o;
      I.push({ x: a, y: t, dx: r ? -0.8 : 0.8, dy: 0.3, len: 6 + 12 * l(), phase: 6.4 * l(), rock: !1 });
    }
    A(
      t,
      [
        [70, n - 82],
        [84, n - 66],
        [84, n + 51],
        [69, n + 69],
      ],
      "#70624c",
      3,
    ),
      t.save(),
      P(t, c, "#9c815c"),
      t.clip();
    const f = ["#ac9270", "#aa8b66", "#9c805c", "#b59972", "#a48865", "#ab916d", "#a18462", "#b0946f"];
    for (let e = 0, o = n - 80; o < n + 66; e++) {
      const n = 8 + Math.floor(6 * l()),
        a = t.createLinearGradient(0, o, 0, o + n);
      a.addColorStop(0, f[Math.floor(l() * f.length)]),
        a.addColorStop(0.67, f[Math.floor(l() * f.length)]),
        a.addColorStop(1, "#866c53"),
        (t.fillStyle = a),
        t.fillRect(0, o, 81, n),
        A(
          t,
          [
            [0, o],
            [81, o],
          ],
          "#473e31",
          1.25,
        ),
        A(
          t,
          [
            [0, o + 1.1],
            [81, o + 1.1],
          ],
          "#f0cfa269",
          0.65,
        );
      for (let e = 0; e < 10; e++) {
        const a = 80 * l(),
          r = o + 2 + l() * (n - 3),
          i = 5 + 33 * l(),
          s = l() - 0.5;
        A(
          t,
          [
            [a, r],
            [a + 0.42 * i, r + s],
            [a + 0.74 * i, r - 0.46 * s],
            [a + i, r + s],
          ],
          e % 3 ? "#5548335c" : "#edcba173",
          0.72,
        );
      }
      if (e % 3 == 1) {
        const e = 14 + 51 * l(),
          a = o + 0.58 * n;
        D(t, e, a, 4.7, 1.6, null, "#68533cb6", 0.8), D(t, e - 0.35, a, 2.1, 0.68, "#5c4936");
      }
      for (const e of [6, 73]) D(t, e, o + 0.55 * n, 1, 1.05, "#524d40");
      o += n;
    }
    const u = t.createLinearGradient(61, 0, 81, 0);
    u.addColorStop(0, "#34564500"),
      u.addColorStop(1, "#34564570"),
      (t.fillStyle = u),
      t.fillRect(61, n - 82, 22, 152),
      t.restore(),
      P(t, c, null, "#5b5140", 1.6);
    for (const e of [n - 63, n + 55])
      for (const o of [12, 71])
        D(t, o + 1, e + 3, 6.7, 6.7, "#413a2c85"),
          D(t, o, e, 5.6, 5.8, "#ac8c5d", "#3b4538", 1.25),
          D(t, o - 0.55, e - 0.72, 3.5, 3.25, null, "#705c41", 0.8),
          D(t, o - 0.65, e - 0.75, 1.64, 1.46, null, "#e3c398", 0.64);
    A(
      t,
      [
        [77, n - 48],
        [77, n + 38],
      ],
      "#564631",
      4,
    );
    for (let e = n - 48; e < n + 35; e += 11)
      A(
        t,
        [
          [77, e],
          [77, e + 8 + 2 * l()],
        ],
        "#e3bb73",
        2.5,
      );
    for (const e of [n - 42, n - 12, n + 16, n + 36])
      D(t, 82, e + 1, 4.8, 6.9, "#273534", "#182e2e", 1.15),
        A(
          t,
          [
            [81, e - 4],
            [80, e],
            [81, e + 4],
          ],
          "#69706a",
          0.9,
        );
    t.restore();
    const p = r ? s.w - 34 : 34;
    (t.fillStyle = "#233731"),
      t.fillRect(p - 31, n - 23, 62, 47),
      (t.fillStyle = "#e0c595"),
      t.fillRect(p - 29, n - 21, 58, 43),
      (t.strokeStyle = "#816d4b"),
      (t.lineWidth = 1),
      t.strokeRect(p - 26, n - 18, 52, 37);
    for (const e of [-24, 24]) for (const o of [-16, 17]) D(t, p + e, n + o, 1, 1, "#5e5d4c");
    const y = (e) => "900 " + (e.length > 6 ? "12" : "14") + "px ui-monospace,monospace";
    W(t, e.plate[0], p, n - 8, { font: y(e.plate[0]), align: "center", fill: "#28372f" }),
      W(t, e.plate[1], p, n + 9, { font: y(e.plate[1]), align: "center", fill: "#28372f" });
  }
  function K(e, t, o, n) {
    if ((e.save(), e.translate(t, o), n)) {
      P(
        e,
        [
          [-20, -12],
          [7, -24],
          [28, -9],
          [4, 2],
        ],
        "#9a573e",
        "#2c3833",
        2,
      ),
        P(
          e,
          [
            [-20, -12],
            [4, 2],
            [4, 16],
            [-20, 3],
          ],
          "#d1ae78",
          "#3b4438",
          1.7,
        ),
        P(
          e,
          [
            [4, 2],
            [28, -9],
            [28, 4],
            [4, 16],
          ],
          "#967651",
          "#3b4438",
          1.7,
        );
      for (const t of [-12, -6, 0])
        A(
          e,
          [
            [t, 0.5 * (t + 12) - 7],
            [t, 4 + 0.5 * (t + 12)],
          ],
          "#8a7050",
          1,
        );
      P(
        e,
        [
          [-24, -13],
          [-1, -27],
          [11, -24],
          [-12, -10],
        ],
        "#bd7853",
        "#48443a",
        1.5,
      ),
        A(
          e,
          [
            [-1, -26],
            [11, -24],
            [31, -9],
          ],
          "#dfac77",
          2.2,
        );
      for (let t = 0; t < 8; t++) {
        const o = (t * Math.PI) / 4;
        A(
          e,
          [
            [17, 8],
            [17 + 8 * Math.cos(o), 8 + 8 * Math.sin(o)],
          ],
          "#493f30",
          2.2,
        );
      }
      D(e, 17, 8, 8, 8, null, "#674a34", 2.8), D(e, 17, 8, 2.4, 2.4, "#e3b16f");
    } else {
      for (let t = -2; t <= 2; t++) {
        const o = 5 * t,
          n = 2 * -t;
        A(
          e,
          [
            [o - 12, n - 7],
            [o + 12, n + 7],
          ],
          "#544232",
          4,
        ),
          A(
            e,
            [
              [o - 12, n - 8],
              [o + 11, n + 6],
            ],
            "#c09b6d",
            2.5,
          );
      }
      for (const t of [-7, 7])
        A(
          e,
          [
            [t - 9, 0.55 * t + 5],
            [t + 9, 0.55 * t - 4],
          ],
          "#49433a",
          2,
        );
    }
    e.restore();
  }
  function U() {
    const e = i,
      { w: t, h: o, rocks: n } = s,
      a = "gale" === s.id,
      l = "cutwater" === s.id;
    (I = []),
      (r.width = t),
      (r.height = o),
      (O = a ? 17301 : l ? 39621 : 437 * s.id.charCodeAt(0) + t),
      (e.fillStyle = owTheme().water || (a ? m : l ? "#204f54" : s.water || "#23534e")),
      e.fillRect(0, 0, t, o),
      swlDepth(e, t, o),
      owSeaFloor(e, t, o),
      (function (e, t, o, n) {
        const a = document.createElement("canvas");
        (a.width = Math.ceil(o / 4)), (a.height = Math.ceil(n / 4));
        const r = a.getContext("2d");
        r.scale(0.25, 0.25);
        for (const [e, o, n] of t) {
          const t = r.createRadialGradient(
            e + 0.11 * n,
            o + 0.22 * n,
            0.5 * n,
            e + 0.11 * n,
            o + 0.22 * n,
            1.79 * n,
          );
          t.addColorStop(0, "#fff"),
            t.addColorStop(0.4, "#ffffffba"),
            t.addColorStop(0.69, "#ffffff49"),
            t.addColorStop(1, "#ffffff00"),
            (r.fillStyle = t),
            r.fillRect(e - 2 * n, o - 2 * n, 4 * n, 4 * n);
        }
        for (const { y: e, side: t } of s.docks) {
          const n = "east" === t ? o - 29 : 29,
            a = r.createRadialGradient(n, e, 38, n, e, 151);
          a.addColorStop(0, "#fff"),
            a.addColorStop(0.4, "#ffffff9c"),
            a.addColorStop(1, "#ffffff00"),
            (r.fillStyle = a),
            r.fillRect(n - 153, e - 153, 306, 306);
        }
        r.globalCompositeOperation = "source-in";
        const i = r.createLinearGradient(0, 0, o, n);
        i.addColorStop(0, "#63947e"),
          i.addColorStop(0.54, "#527e72"),
          i.addColorStop(1, "#689181"),
          (r.fillStyle = i),
          r.fillRect(0, 0, 4 * a.width, 4 * a.height),
          e.save(),
          (e.globalAlpha = 0.38),
          e.drawImage(a, 0, 0, o, n),
          e.restore();
        const l = e.createLinearGradient(0, 0, o, n);
        l.addColorStop(0, "#a3bead19"),
          l.addColorStop(0.53, "#a3bead00"),
          l.addColorStop(1, "#102a3528"),
          (e.fillStyle = l),
          e.fillRect(0, 0, o, n);
        const d = G(o, n);
        for (let a = 0; a < Math.ceil((o * n) / 620); a++) {
          const r = d() * o,
            i = d() * n;
          if (!t.some(([e, t, o]) => (r - e) ** 2 + (i - t) ** 2 < (1.46 * o) ** 2)) continue;
          const s = 5 + 20 * d();
          e.beginPath(),
            e.moveTo(r, i),
            e.quadraticCurveTo(r + 0.5 * s, i - 1.2, r + s, i + 0.15),
            (e.strokeStyle = a % 3 ? "#b3c5ae23" : "#142f3929"),
            (e.lineWidth = 0.75 + 0.6 * d()),
            e.stroke();
        }
      })(e, n, t, o);
    for (let n = 0; n < 520; n++) {
      const a = N() * t,
        r = N() * o,
        i = 34 * N() + 5;
      A(
        e,
        [
          [a, r],
          [a + 0.31 * i, r - 2],
          [a + 0.62 * i, r - 1],
          [a + i, r - 4],
        ],
        n % 4 ? "#98b99c13" : "#b3c3a92b",
        1.4,
      );
    }
    if (s.expedition)
      if ("cable" === s.id) {
        const t = [
          [496, 720],
          [626, 673],
          [796, 616],
          [931, 549],
          [1090, 470],
          [1215, 382],
          [1431, 279],
          [1623, 201],
        ];
        e.setLineDash([10, 8, 2, 8]), A(e, t, "#9cc2ad75", 1.8), e.setLineDash([]);
        for (const o of [1, 4, 6]) {
          const [n, a] = t[o];
          D(e, n, a, 7, 7, null, "#e1c591a6", 1.2),
            A(
              e,
              [
                [n - 5, a + 5],
                [n + 5, a - 5],
              ],
              "#e1c591ad",
              1.3,
            );
        }
      } else if (s.pan) {
        const t = s.pan;
        D(e, t.x, t.y, t.rx, t.ry, "#adb48236", "#d9d9a190", 2),
          e.setLineDash([7, 9]),
          D(e, t.x, t.y, t.rx - 17, t.ry - 10, null, "#c1cca58c", 1.6),
          e.setLineDash([]);
        for (let o = -3; o <= 3; o++) {
          const n = t.y + 31 * o,
            a = t.rx * Math.sqrt(1 - ((31 * o) / t.ry) ** 2) - 52;
          for (let r = t.x - a + ((9 * (o + 3)) % 25); r < t.x + a - 20; r += 48)
            A(
              e,
              [
                [r, n],
                [r + 8, n - 3],
                [r + 17, n - 2],
              ],
              "#ead6a73f",
              1.7,
            );
        }
        for (const o of [t.x - t.rx + 15, t.x + t.rx - 15]) {
          A(
            e,
            [
              [o, t.y + 33],
              [o, t.y + 2],
            ],
            "#183f3d",
            5,
          );
          for (let n = 2; n < 28; n += 8)
            A(
              e,
              [
                [o, t.y + n],
                [o, t.y + n + 4],
              ],
              "#e5cc91",
              3,
            );
        }
      } else if (s.eddies)
        for (const t of s.eddies) {
          e.setLineDash([4, 8]), D(e, t.x, t.y, t.rx, t.ry, null, "#d8cf9a80", 1.7), e.setLineDash([]);
          for (const o of [0.65, 2.42, 3.75, 5.5]) {
            const n = t.x + t.rx * Math.cos(o),
              a = t.y + t.ry * Math.sin(o),
              r = Math.atan2(t.sign * t.ry * Math.cos(o), -t.sign * t.rx * Math.sin(o));
            e.save(),
              e.translate(n, a),
              e.rotate(r),
              A(
                e,
                [
                  [-7, -4],
                  [1, 0],
                  [-7, 4],
                ],
                "#ead6a8aa",
                2,
              ),
              e.restore();
          }
        }
      else
        for (const [t, o, n] of [
          [615, 585, 0.35],
          [878, 636, 3.45],
          [400, 285, 0.95],
        ])
          e.beginPath(),
            e.moveTo(t, o),
            e.arc(t, o, 145, n - 0.22, n + 0.22),
            e.closePath(),
            (e.fillStyle = "#dcc99b20"),
            e.fill(),
            D(e, t, o, 9, 9, "#e1ca8c", "#354344", 2),
            D(e, t, o, 3, 3, "#fff1b4");
    const d = a
      ? [
          [0, 258, 80, 246, 170, 263, 270, 238],
          [479, 82, 509, 65, 624, 61, 749, 32],
          [434, 583, 508, 563, 638, 565, 800, 545],
          [775, 160, 738, 225, 702, 239, 692, 331],
        ]
      : l
        ? [
            [936, 681, 863, 549, 885, 392, 942, 303],
            [942, 303, 969, 253, 1e3, 219, 1050, 177],
          ]
        : [];
    for (let t = 0; t < d.length; t++) {
      const o = d[t];
      e.beginPath(),
        e.moveTo(o[0], o[1]),
        e.bezierCurveTo(...o.slice(2)),
        e.setLineDash([4, 8]),
        (e.strokeStyle = "#a5c5a353"),
        (e.lineWidth = 1),
        e.stroke(),
        e.setLineDash([]);
    }
    const c = a
      ? [
          [196, 288],
          [480, 321],
          [622, 337],
          [657, 188],
          [498, 478],
          [754, 195],
          [160, 89],
          [248, 534],
        ]
      : l
        ? [
            [84, 461],
            [310, 219],
            [408, 550],
            [822, 630],
            [884, 165],
            [1044, 295],
            [713, 693],
            [156, 660],
          ]
        : [];
    swlSplit();
    if (
      ((function (e) {
        const t = i,
          o = e
            .map(([e, t, o], n) => {
              const a = G(e, t);
              return {
                x: e,
                y: t,
                r: o,
                i: n,
                angle: 0.67 * (a() - 0.5),
                cut: H[Math.floor(a() * H.length)],
                stone: ((owP) => owP[Math.floor(a() * owP.length)])(owStones() || $),
                seed: a(),
              };
            })
            .sort((e, t) => e.y - t.y || e.x - t.x);
        t.save(), (t.lineJoin = "round"), (t.lineCap = "round");
        for (const { x: e, y: n, r: a, angle: r, cut: i, seed: s } of o)
          t.save(),
            t.translate(e, n),
            t.rotate(r),
            t.scale(a / 50, a / 50),
            t.save(),
            t.translate(2, 6),
            (t.lineWidth = 7),
            (t.strokeStyle = "#133c4099"),
            t.stroke(i.rim),
            t.restore(),
            (t.lineWidth = 11),
            (t.strokeStyle = "#56998d66"),
            t.setLineDash([37, 20, 15, 48, 61, 31]),
            (t.lineDashOffset = 212 * s),
            t.stroke(i.rim),
            (t.strokeStyle = "#b1d0b255"),
            (t.lineWidth = 6),
            t.setLineDash([23, 8, 5, 34, 13, 49]),
            (t.lineDashOffset = 112 * s),
            t.stroke(i.rim),
            t.restore();
        for (const { x: n, y: a, r: r, i: i, angle: s, cut: l, stone: d, seed: c } of o) {
          t.save(), t.translate(n, a), t.rotate(s), t.scale(r / 50, r / 50);
          const [o, h, f, u] = d,
            p = Math.min(3.6, 105 / r);
          if (
            (t.save(),
            t.clip(l.rim),
            (t.fillStyle = f),
            t.fill(l.rim),
            (t.fillStyle = u),
            t.fill(l.split),
            (t.fillStyle = h),
            t.fill(l.cap),
            (t.fillStyle = o),
            t.fill(l.sun),
            c < 0.52
              ? ((t.fillStyle = u), t.fill(l.cleft))
              : r > 34 &&
                (P(
                  t,
                  [
                    [-26, -15],
                    [-18, -23],
                    [-4, -24],
                    [-1, -20],
                    [-3, -14],
                    [-17, -10],
                  ],
                  f,
                ),
                P(
                  t,
                  [
                    [-26, -15],
                    [-18, -24],
                    [-6, -26],
                    [-1, -22],
                    [-9, -17],
                  ],
                  o,
                ),
                A(
                  t,
                  [
                    [2, -12],
                    [9, -14],
                  ],
                  f,
                  2.6,
                )),
            (t.lineWidth = 0.78 * p),
            (t.strokeStyle = "#374a44"),
            t.stroke(l.edge),
            (t.strokeStyle = "#f6e5bf"),
            (t.lineWidth = p),
            t.stroke(l.gleam),
            t.rotate(-s),
            P(
              t,
              [
                [-55, 12],
                [-31, 29],
                [-15, 33],
                [-4, 32],
                [2, 36],
                [24, 30],
                [38, 21],
                [53, 0],
                [53, 52],
                [-53, 52],
              ],
              "#244846ad",
            ),
            A(
              t,
              [
                [-17, 39],
                [-5, 42],
                [9, 41],
              ],
              "#98b89a99",
              1.8,
            ),
            c > 0.37 &&
              r >= 35 &&
              (P(
                t,
                [
                  [10, 25],
                  [17, 15],
                  [32, 10],
                  [44, 11],
                  [49, 29],
                  [27, 44],
                  [10, 41],
                ],
                u,
                "#283f3a",
                0.75 * p,
              ),
              P(
                t,
                [
                  [10, 25],
                  [17, 15],
                  [32, 10],
                  [44, 11],
                  [33, 22],
                  [20, 26],
                ],
                h,
              ),
              A(
                t,
                [
                  [14, 23],
                  [20, 18],
                  [29, 15],
                ],
                o,
                2.4,
              )),
            swlRockSkin(t, n, a, r, c, i),
            t.restore(),
            (t.strokeStyle = "#1b3532"),
            (t.lineWidth = 0.72 * p),
            t.stroke(l.rim),
            t.restore(),
            !e.some(([e, t, o], s) => s !== i && Math.hypot(n - e, a + r - t) < o + 10))
          ) {
            const e = a + r + 1,
              o = Math.min(26, 0.52 * r);
            A(
              t,
              [
                [n - o, e - 3],
                [n - 0.58 * o, e],
                [n - 0.22 * o, e - 0.8],
                [n + 0.13 * o, e + 0.3],
                [n + 0.65 * o, e - 1],
              ],
              "#a9cdb3",
              1.7,
            ),
              A(
                t,
                [
                  [n + 0.85 * o, e - 1],
                  [n + o, e - 2],
                ],
                "#a9cdb3",
                1.5,
              );
          }
          for (const t of [0.67 * i, 0.67 * i + 1.96, 0.67 * i + 4.09]) {
            const o = Math.cos(t),
              s = Math.sin(t),
              l = n + o * (r + 5),
              d = a + s * (r + 5);
            e.some(([e, t, o], n) => n !== i && Math.hypot(l - e, d - t) < o + 7) ||
              I.push({ x: l, y: d, dx: o, dy: s, len: 8 + 0.15 * r, phase: t, rock: !0 });
          }
        }
        t.restore();
      })(n),
      s.pan)
    ) {
      const t = 1293,
        o = 154;
      for (const n of [-15, 4, 22])
        P(
          e,
          [
            [t + n - 4, o + 6],
            [t + n - 3, o - 19],
            [t + n + 3, o - 19],
            [t + n + 5, o + 7],
          ],
          "#a66b4e",
          "#473e35",
          1.4,
        ),
          A(
            e,
            [
              [t + n - 4, o - 17],
              [t + n + 4, o - 17],
            ],
            "#e4c598",
            2,
          );
    }
    s.eddies && (K(e, 582, 458, !0), K(e, 1191, 312, !1));
    const h = a
      ? [
          [319, 288],
          [480, 327],
          [605, 442],
          [720, 419],
          [502, 243],
          [184, 495],
          [164, 405],
        ]
      : l
        ? [
            [522, 396],
            [620, 395],
            [527, 295],
            [616, 291],
            [874, 400],
            [965, 367],
            [1001, 250],
            [176, 581],
          ]
        : s.buoys || [];
    for (const e of h) F(...e);
    if ((s.docks.forEach(q), s.sling)) {
      const { post: t, orbit: o, gate: n, colour: a } = s.sling,
        r = a || "#edca7a";
      if (
        (t &&
          (e.setLineDash([5, 8]),
          D(e, t.x, t.y, o || 40, o || 40, null, r + "77", 1.2),
          e.setLineDash([]),
          D(e, t.x, t.y, 7, 7, "#163c39", r, 2)),
        n)
      ) {
        const t = -n.ny * n.half,
          o = n.nx * n.half;
        A(
          e,
          [
            [n.x - t, n.y - o],
            [n.x + t, n.y + o],
          ],
          r,
          3,
        );
        for (const a of [-1, 1]) D(e, n.x + a * t, n.y + a * o, 5, 5, "#163c39", r, 2);
        W(e, "RECEIVER", n.x, n.y - 35, {
          align: "center",
          font: "800 14px ui-monospace,monospace",
          stroke: "#173e3a",
          fill: r,
        });
      }
    }
    const f = a
      ? [
          ["THE BREAKERS", 408, 172],
          ["SOUTH REEF", 677, 550],
        ]
      : l
        ? [
            ["THE BREAKWATER", 331, 274],
            ["CENTRAL CUT", 574, 409],
            ["RAIL CHANNEL", 945, 331],
          ]
        : s.labels || [];
    for (const [t, o, n] of f)
      W(e, t, o, n, { align: "center", fill: "#dae1bc", stroke: m, font: "800 15px ui-monospace,monospace" });
    a &&
      W(e, "DEEP WATER", 635, 315, {
        align: "center",
        fill: "#b5c7a784",
        font: "700 13px ui-monospace,monospace",
      }),
      W(e, s.name.toUpperCase(), 20, o - 32, { fill: "#b5c7a790", font: "700 15px ui-monospace,monospace" });
    const u = t - 64,
      p = 53;
    D(e, u, p, 25, 25, null, "#c6cc9b85"),
      P(
        e,
        [
          [u, 35],
          [u - 5, 57],
          [u, 54],
          [u + 5, 57],
        ],
        "#f4de9d",
      ),
      A(
        e,
        [
          [u - 15, p],
          [u + 15, p],
        ],
        "#f4de9d8c",
      ),
      W(e, "N", u, 67, { align: "center", font: "700 10px ui-monospace,monospace" }),
      swlEdge(e, t, o);
  }
  const Y = Array.from({ length: 14 }, () => ({})),
    j = 0.82;
  let V = null,
    Z = 0,
    J = 0,
    z = -10,
    Q = 0,
    X = 0;
  function _(e, t, o, r) {
    const i = a,
      f = o && !k.matches ? 0.8 * Math.sin(3 * t + e.id) : 0,
      p = e.x,
      y = e.y + f,
      m = e.a || 0,
      b = "bell" === e.kind || "sack" === e.kind,
      x = e.eddy ? m : o ? 0.38 * Math.sin(2.7 * e.id) + 0.034 * f : b ? 0.18 * Math.sin(m) + 0.1 : m + 0.12;
    if ((D(i, p + 1, e.y + 5, Math.min(15, e.r || 12), 8, "#092d3494"), o)) {
      i.save(), (i.strokeStyle = e.cool ? "#ed9d75" : "#c8ead3a8"), (i.lineWidth = 1.4);
      for (const t of [0.24, 3.45])
        i.beginPath(), i.ellipse(p, e.y + 3, 19 + f, 14 + f, 0, t, t + 1.7), i.stroke();
      i.restore();
    } else e.snag > 0.14 && D(i, p, y, 19, 16, null, "#ffbb7b", 2.5);
    if (
      (i.save(),
      i.translate(p, y - (r?.height || 0)),
      r
        ? (i.scale(r.scale, r.scale), i.rotate(Math.atan2(Math.sin(x), Math.cos(x)) * (1 - r.travel)))
        : i.rotate(x),
      e.eddy &&
        (A(
          i,
          [
            [-31, -4],
            [-22, -3],
            [-17, -5],
          ],
          "#b7c5a79c",
          1.5,
        ),
        A(
          i,
          [
            [-28, 5],
            [-21, 4],
            [-17, 6],
          ],
          "#b7c5a79c",
          1.3,
        )),
      e.timber)
    ) {
      for (const [e, t, o] of [
        [-6, 28, "#b58d60"],
        [0, 33, "#cda576"],
        [6, 26, "#a57950"],
      ]) {
        const n = -t / 2;
        P(
          i,
          [
            [n, e - 3],
            [n + t - 1, e - 3],
            [n + t, e + 2],
            [n + 1, e + 3],
          ],
          o,
          g,
          1.6,
        ),
          A(
            i,
            [
              [n + 4, e],
              [n + t - 5, e - 1],
            ],
            "#815c40",
            1,
          );
      }
      for (const e of [-8, 7])
        A(
          i,
          [
            [e, -9],
            [e + 1, 9],
          ],
          "#414336",
          2.25,
        );
    } else
      switch (e.kind) {
        case "crate":
          P(
            i,
            [
              [-12, -10],
              [8, -12],
              [12, -9],
              [13, 10],
              [-8, 12],
              [-12, 8],
            ],
            "#995731",
            g,
            2,
          ),
            P(
              i,
              [
                [-12, -10],
                [8, -12],
                [10, 7],
                [-10, 9],
              ],
              "#bf7940",
              "#3d3529",
              1.6,
            ),
            A(
              i,
              [
                [-10, 7],
                [6, -10],
              ],
              "#f5c16e",
              2.5,
            ),
            A(
              i,
              [
                [-10, -8],
                [8, 6],
              ],
              "#654022",
              4,
            ),
            A(
              i,
              [
                [-10, -9],
                [8, 6],
              ],
              "#ffe2a2",
              2.5,
            ),
            A(
              i,
              [
                [-10, 7],
                [-11, -9],
                [7, -11],
                [9, 6],
                [-10, 8],
              ],
              "#f4bd70",
              2.2,
            );
          break;
        case "bell":
          e.frameCeiling && i.scale(e.r / 16, e.r / 16),
            D(i, 0, -11, 3.6, 4.2, null, "#513e28", 2.8),
            D(i, 0, 9, 3.2, 3.7, "#d89a49", g, 1.6),
            i.beginPath(),
            i.moveTo(-12, 7),
            i.quadraticCurveTo(-6, 1, -6, -5),
            i.bezierCurveTo(-5, -12, 5, -12, 6, -5),
            i.quadraticCurveTo(6, 1, 12, 7),
            i.closePath(),
            (i.fillStyle = "#edbd61"),
            i.fill(),
            (i.lineWidth = 2),
            (i.strokeStyle = g),
            i.stroke(),
            A(
              i,
              [
                [-12, 7],
                [0, 9],
                [12, 7],
              ],
              e.frameCeiling ? "#415a46" : "#785d30",
              3.2,
            ),
            A(
              i,
              [
                [-3, -6],
                [-5, 1],
              ],
              "#fff0b5",
              2,
            );
          break;
        case "sack":
          D(i, 0, 2, 11, 10, "#b88552", g, 2),
            D(i, -1, 0.8, 9, 8.4, "#efcf8a"),
            P(
              i,
              [
                [-3, -5],
                [-7, -12],
                [-1, -10],
                [5, -13],
                [4, -5],
              ],
              "#ffdd96",
              g,
              1.6,
            ),
            A(
              i,
              [
                [-3, -4],
                [-6, 0],
                [-7, 5],
              ],
              "#fff0b9",
              2.3,
            ),
            A(
              i,
              [
                [2, -4],
                [5, 1],
                [5, 4],
              ],
              "#ba8346",
              1.5,
            ),
            A(
              i,
              [
                [-5, -5],
                [5, -6],
                [8, -3],
              ],
              "#ba4b31",
              2.6,
            );
          break;
        case "drum":
          P(
            i,
            [
              [-12, -10],
              [10, -10],
              [14, 0],
              [10, 10],
              [-12, 10],
            ],
            "#a96044",
            g,
            2,
          ),
            A(
              i,
              [
                [-9, -6],
                [10, -6],
              ],
              "#f58e57",
              4.6,
            ),
            A(
              i,
              [
                [-9, 6],
                [11, 6],
              ],
              "#844134",
              5,
            ),
            D(i, -11, 0, 4.7, 10, "#da7448", g, 1.7),
            D(i, -11, -3, 1.9, 3, "#362e2a", "#ffd690");
          for (const e of [-3, 6])
            A(
              i,
              [
                [e, -9],
                [e + 1, 0],
                [e, 9],
              ],
              g,
              4.5,
            ),
              A(
                i,
                [
                  [e, -9],
                  [e + 1, 0],
                  [e, 9],
                ],
                "#f1db9d",
                2.5,
              );
          break;
        case "motor":
          P(
            i,
            [
              [-15, -8],
              [8, -10],
              [14, -3],
              [12, 7],
              [-10, 10],
              [-15, 4],
            ],
            "#a9b29a",
            g,
            2,
          ),
            P(
              i,
              [
                [-6, -6],
                [7, -7],
                [9, 5],
                [-6, 6],
              ],
              "#e1cf9e",
              "#6e715b",
            ),
            D(i, -10, -1, 4.8, 6.2, "#35616a", g, 1.7),
            D(i, -10, -2, 2.3, 2.9, "#e3dbb1");
          for (const e of [-2, 2, 6])
            A(
              i,
              [
                [e, -4],
                [e, 3],
              ],
              "#32585d",
              2,
            );
          A(
            i,
            [
              [-4, -7],
              [6, -8],
            ],
            "#fff2c1",
            2.5,
          ),
            A(
              i,
              [
                [-6, 7],
                [10, 6],
              ],
              "#4c6862",
              2,
            );
      }
    if ((i.restore(), o && e.marked)) {
      const e = s.sling.colour || "#f1ce7e";
      i.setLineDash([3, 5]),
        D(i, p, y, 22, 17, null, e, 2.2),
        i.setLineDash([]),
        W(i, "CAST FREIGHT", p, y + 26, {
          align: "center",
          font: "800 12px ui-monospace,monospace",
          stroke: "#173e3a",
          fill: e,
        });
    }
    if (
      (o &&
        (function (e, t, o, a) {
          const r = (n.clientWidth || l) / l,
            i = Math.min(21, Math.max(10, 16 / r)),
            s = "$" + t.v,
            f = (0.31 * s.length + 0.17) * i,
            p = 17 + 0.6 * i;
          let y = o,
            g = a - p;
          t.y - p - 0.62 * i < h &&
            (t.staged || t.marked ? ((y += o - c > 0.5 * l ? -f - 18 : f + 18), (g = a)) : (g = a + p)),
            o - c < 0 ||
              o - c > l ||
              a - h < 0 ||
              a - h > d ||
              ((y = Math.max(c + f, Math.min(y, c + l - f))),
              W(e, s, y, g, {
                align: "center",
                font: "bold " + i + "px ui-monospace,monospace",
                stroke: "#123e3d",
                width: Math.max(2, 4 / r),
                fill: t.cool ? "#dfba9a" : u,
              }));
        })(i, e, p, y),
      o && e.staged)
    ) {
      const t = p + e.r + 4,
        o = y + 3;
      A(
        i,
        [
          [t, o + 8],
          [t, o - 9],
        ],
        "#ffe6b3",
        2,
      ),
        P(
          i,
          [
            [t, o - 9],
            [t + 11, o - 6],
            [t, o - 2],
          ],
          "#d77c47",
          "#284839",
          1,
        ),
        W(i, "STAGED", p, y + 25, {
          font: "bold 9px ui-monospace,monospace",
          align: "center",
          fill: "#ffe0ac",
          stroke: "#264439",
          width: 2.5,
        });
    }
  }
  const ee = [];
  const te = [];
  function oe(e, t) {
    if (k.matches) return;
    const o = t.type;
    if ("bump" !== o && "hook" !== o && "lost" !== o && "deposit" !== o) return;
    const n = "deposit" === o ? e.berth : "hook" === o ? e.cargo[e.cargo.length - 1] : e.b;
    n &&
      (te.length >= 12 && te.shift(),
      te.push({
        boat: e.b,
        x: n.x,
        y: n.y,
        start: e.t,
        type: o,
        life: "deposit" === o ? 0.78 : "hook" === o ? 0.48 : 0.39,
      }));
  }
  function ne(t, o) {
    const n = e.soundingMarks(o),
      a = o.soundingRun;
    if (n && !o.soundingFiled && !o.soundingReceipt)
      if (a) {
        const e = n[a.n],
          o = n[a.n + 1],
          r = o[0] - e[0],
          i = o[1] - e[1],
          s = Math.hypot(r, i),
          l = -i / s,
          d = r / s;
        t.save(), t.setLineDash([4, 6]);
        for (const n of [-1, 1])
          A(
            t,
            [
              [e[0] + 30 * l * n, e[1] + 30 * d * n],
              [o[0] + 30 * l * n, o[1] + 30 * d * n],
            ],
            "#f4dba9a8",
            1.25,
          );
        t.restore();
        for (let e = 0; e <= a.n; e++) D(t, ...n[e], 3, 3, "#efd7a8", "#384638", 1.1);
        const [c, h] = o;
        D(t, c, h, 18, 18, null, "#efdaa6c9", 1.1),
          A(
            t,
            [
              [c - 6, h],
              [c + 6, h],
            ],
            "#fae1ae",
            1.6,
          ),
          A(
            t,
            [
              [c, h - 6],
              [c, h + 6],
            ],
            "#fae1ae",
            1.6,
          ),
          a.hold &&
            (t.beginPath(),
            t.arc(c, h, 19, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * Math.min(1, a.hold / 0.65)),
            (t.strokeStyle = "#f9d17a"),
            (t.lineWidth = 2.5),
            t.stroke()),
          W(t, "STOP " + (a.n + 1), c, h - 24, {
            align: "center",
            font: "bold 10px ui-monospace,monospace",
            stroke: "#293f3d",
            width: 3,
          });
      } else
        !(function (e, t) {
          const [o, n] = t;
          A(
            e,
            [
              [o - 6, n + 5],
              [o - 6, n - 9],
              [o + 4, n - 7],
              [o - 6, n - 4],
            ],
            "#ead3a0",
            1.7,
          );
        })(t, n[0]),
          W(t, "LEAD", n[0][0], n[0][1] + 14, {
            align: "center",
            font: "bold 9px ui-monospace,monospace",
            stroke: "#284a48",
            width: 2.5,
          });
    if (o.soundingReceipt) {
      const e = o.cargo.find((e) => e.id === o.soundingReceipt.id);
      if (e) {
        const o = e.x + 10,
          n = e.y - 13;
        P(
          t,
          [
            [o - 3, n - 4],
            [o + 4, n - 4],
            [o + 4, n + 4],
            [o - 3, n + 4],
          ],
          "#d8c191",
          "#37473d",
          1,
        );
      }
    }
    if (o.sweepRun) {
      const e = o.cargo.at(-1),
        n = o.sweepRun;
      if (e) {
        t.save(), t.translate(e.x, e.y), t.rotate(n.a);
        const o = 0.15 + 0.95 * n.blade;
        t.beginPath(),
          t.moveTo(2, 0),
          t.lineTo(-18 * Math.cos(o), -18 * Math.sin(o)),
          (t.strokeStyle = "#253b36"),
          (t.lineWidth = 3),
          t.stroke(),
          A(
            t,
            [
              [-11 * Math.cos(o), -11 * Math.sin(o)],
              [-22 * Math.cos(o), -22 * Math.sin(o)],
            ],
            "#f1b572",
            3.4,
          ),
          t.restore(),
          D(t, e.x, e.y, 19, 17, null, "#edc789", 1.25);
      }
    }
  }
  function ae(e, t) {
    return Math.hypot(e.x - t.x, e.y - t.y);
  }
  let re = 0,
    ie = null,
    se = 0,
    le = 0;
  function de(t, o) {
    needsChartFrame = false;
    const n = o,
      i = "over" === t.phase && "bank" === t.reason,
      s = ie !== t.b || l !== se || d !== le;
    (se = l), (le = d);
    const f = Math.max(0, Math.min(0.06, t.t - re));
    (ie = t.b), (re = t.t);
    const m = k.matches || s ? 1 : 1 - Math.pow(0.84, 60 * f);
    "run" === t.phase && (o = t.t);
    const b = a,
      { w: x, h: w } = t.map,
      S = e.bankBerth(t),
      C = Math.max(0, Math.min(x - l, t.b.x - 0.5 * l));
    c = Math.max(0, Math.min(x - l, c + (C - c) * m));
    const v = Math.max(0, Math.min(w - d, t.b.y - 0.53 * d));
    if (
      ((h = Math.max(0, Math.min(w - d, h + (v - h) * m))),
      b.save(),
      b.translate(-c, -h),
      b.drawImage(swlWater || r, 0, 0),
      swlSwell(b, k.matches ? 0 : performance.now() / 1e3),
      swlSurf(b, k.matches ? 0 : performance.now() / 1e3, t.map.rocks),
      owSeaLive(b, k.matches ? 0 : performance.now() / 1e3),
      swlGlints(b, k.matches ? 0 : performance.now() / 1e3),
      swlWater && b.drawImage(r, 0, 0),
      swlBuoysDraw(b, k.matches ? 0 : performance.now() / 1e3),
      (function (e, t) {
        const o = k.matches ? 0 : t;
        for (const { x: t, y: n, dx: a, dy: r, len: i, phase: s, rock: f } of I) {
          if (t < c - 65 || t > c + l + 65 || n < h - 25 || n > h + d + 25) continue;
          const u = 0.5 + 0.5 * Math.sin(0.92 * o + s),
            p = t + a * (1 + 4 * u),
            y = n + r * (1 + 3 * u),
            g = i * (0.5 + 0.5 * (0.5 + 0.5 * Math.sin(0.67 * o + s + 1.5)));
          e.beginPath(),
            e.moveTo(p - 0.54 * g, y + 0.9),
            e.bezierCurveTo(p - 0.24 * g, y - 1.3, p + 0.14 * g, y - 1.4, p + 0.48 * g, y),
            (e.strokeStyle = f ? "#d1ddba" : "#d5bc90"),
            (e.globalAlpha = (0.1 + 0.31 * u) * (f ? 1 : 0.75)),
            (e.lineWidth = 0.75 + 0.5 * u),
            e.stroke();
        }
        e.globalAlpha = 1;
      })(b, o),
      t.skillEffects?.sluicekey &&
        "needle" === t.map.id &&
        (function (t, o) {
          for (const n of e.sluiceMarks(o)) {
            const { x: e, y: a, half: r, lever: i, phase: s } = n;
            if (e + i + 30 < c || e - i - 30 > c + l || a + r + 24 < h || a - r - 30 > h + d) continue;
            const [, f, p] = o.map.rocks[n.index],
              g = "#1b3532",
              m = "#f5c575",
              k = "#fff0c6",
              b = "open" === s || "closing" === s,
              x = "crank" === s,
              w = x ? 1 - n.work / (n.workDuration || 1.35) : 0,
              S = "open" === s ? "#90efbf" : "closing" === s || x ? "#ffcd64" : "#ff7652";
            t.save(),
              t.translate(e, a),
              (t.lineJoin = "round"),
              (t.lineCap = "round"),
              t.save(),
              t.beginPath(),
              t.rect(-p - 16, -r, 2 * p + 32, 2 * r),
              t.clip(),
              D(t, 0, f - a, p + 16, p + 13, "#375a68"),
              t.restore();
            for (const n of [-1, 1]) {
              const s = n * r,
                l = Math.round(Math.sqrt(p * p - (a + s - f) ** 2));
              A(
                t,
                [
                  [4 - l, s - 5 * n],
                  [l - 4, s - 5 * n],
                ],
                "#254953",
                6,
              ),
                A(
                  t,
                  [
                    [7 - l, s - 10 * n],
                    [16 - l, s - 11 * n],
                    [23 - l, s - 10 * n],
                  ],
                  "#83aba6",
                  1.4,
                ),
                A(
                  t,
                  [
                    [l - 18, s - 10 * n],
                    [l - 9, s - 10 * n],
                  ],
                  "#83aba6",
                  1.4,
                ),
                P(
                  t,
                  [
                    [-l, s],
                    [l, s],
                    [l - 4, s + 7 * n],
                    [4 - l, s + 7 * n],
                  ],
                  "#ac683e",
                  g,
                  2,
                ),
                A(
                  t,
                  [
                    [1 - l, s + n],
                    [l - 1, s + n],
                  ],
                  k,
                  2.5,
                );
              for (const e of [-1, 1]) {
                const o = (l - 4) * e;
                D(t, o, s + 4 * n, 4.6, 4.2, "#d79153", g, 1.8), D(t, o - 1, s + 4 * n - 1, 1.6, 1.3, m);
              }
              P(
                t,
                [
                  [-12, s],
                  [-10, s + 10 * n],
                  [10, s + 10 * n],
                  [12, s],
                ],
                "#d08848",
                g,
                2,
              ),
                A(
                  t,
                  [
                    [-8, s + 8 * n],
                    [8, s + 8 * n],
                  ],
                  m,
                  1.6,
                ),
                D(t, 0, s + 5 * n, 6, 5, g),
                D(t, 0, s + 5 * n, 4, 3.5, S),
                D(t, -1.3, s + 5 * n - 1, 1.2, 1, k);
              const d = n * i,
                c = Math.hypot(e + d - o.b.x, a - o.b.y) <= 19;
              t.save(),
                t.translate(d, 0),
                t.setLineDash([5, 5]),
                D(t, 0, 0, 19, 19, null, c ? k : m, c ? 2.7 : 1.6),
                t.setLineDash([]),
                D(t, 0, 1, 9, 9, g),
                D(t, 0, 0, 7, 7, "#385453", m, 2.6),
                t.rotate(2 * w * Math.PI - 0.65),
                A(
                  t,
                  [
                    [-7, 0],
                    [7, 0],
                  ],
                  m,
                  2.2,
                ),
                D(t, 0, 0, 2, 2, k),
                D(t, 7, 0, 3, 3, y, g, 1.3),
                t.restore();
            }
            if (!b) {
              A(
                t,
                [
                  [0, 3 - r],
                  [0, r - 3],
                ],
                g,
                10,
              ),
                A(
                  t,
                  [
                    [0, 3 - r],
                    [0, r - 3],
                  ],
                  "#e86440",
                  6,
                );
              for (let e = -2; e <= 2; e++) {
                const o = 13 * e;
                P(
                  t,
                  [
                    [-3, o - 1],
                    [3, o - 5],
                    [3, o + 1],
                    [-3, o + 5],
                  ],
                  k,
                );
              }
              x &&
                A(
                  t,
                  [
                    [0, r - 3],
                    [0, (r - 3) * (1 - 2 * w)],
                  ],
                  m,
                  5,
                );
            }
            W(
              t,
              "open" === s
                ? "OPEN " + n.clock.toFixed(1) + "s"
                : "closing" === s
                  ? "CLOSING"
                  : x
                    ? "WINDING"
                    : "reset" === s
                      ? "RESETTING"
                      : n.name.toUpperCase(),
              0,
              -r - 21,
              {
                align: "center",
                font: "800 " + ("shut" === s ? 10 : 12) + "px ui-monospace,monospace",
                fill: "shut" === s ? u : S,
                stroke: g,
              },
            ),
              t.restore();
          }
        })(b, t),
      t.map.pan &&
        "run" === t.phase &&
        (function (t, o, n) {
          const a = o.map.pan;
          if (
            !(a.x + a.rx + 25 < c || a.x - a.rx - 25 > c + l || a.y + a.ry + 25 < h || a.y - a.ry - 25 > h + d)
          ) {
            if (!n.high) {
              t.save(), t.beginPath(), t.ellipse(a.x, a.y, a.rx, a.ry, 0, 0, 2 * Math.PI), t.clip();
              for (let e = -4; e <= 4; e++)
                for (let o = -4; o <= 4; o++) {
                  const n = a.x + 84 * o + (Math.abs(e) % 2) * 29,
                    r = a.y + 34 * e + ((o * o + 1) % 9);
                  A(
                    t,
                    [
                      [n - 14, r + 4],
                      [n - 6, r + 1],
                      [n + 7, r],
                      [n + 15, r - 2],
                    ],
                    "#d1b98369",
                    1.6,
                  );
                }
              t.restore();
            }
            for (const e of [a.x - a.rx + 15, a.x + a.rx - 15]) {
              const o = a.y + (n.high ? 8 : 26);
              A(
                t,
                [
                  [e - 8, o],
                  [e + 8, o],
                ],
                "#183831",
                5.5,
              ),
                A(
                  t,
                  [
                    [e - 8, o],
                    [e + 8, o],
                  ],
                  n.high ? "#cce0c8" : "#ecd195",
                  2.5,
                );
            }
            if (n.held) {
              r(o.b);
              for (const e of o.cargo) e.cradled || r(e);
            }
          }
          function r(n) {
            if (e.sitsOnPan(a, n)) {
              t.save(), t.translate(n.x, n.y), t.rotate(n.a || 0);
              for (const e of [-1, 1]) {
                const a = e * (n === o.b ? 19 : 16),
                  r = [
                    [-17, a + 3 * e],
                    [-7, a],
                    [4, a],
                    [11, a - 2 * e],
                  ];
                A(t, r, "#504c39", 4.3), A(t, r, "#eaca8a", 1.9);
              }
              t.restore();
            }
          }
        })(b, t, e.panSounding(t)),
      t.skillEffects?.ferrybridle &&
        (function (e, t, o) {
          if (!o) return;
          const n = { x: o.x, y: o.y },
            a = { x: o.ex, y: o.ey };
          e.save(),
            e.setLineDash([4, 10]),
            A(
              e,
              [
                [n.x, n.y],
                [a.x, a.y],
              ],
              "rgba(205,222,189,.43)",
              1.4,
            ),
            e.setLineDash([]);
          for (const t of [n, a]) {
            D(e, t.x + 1, t.y + 3, 6.7, 3.8, "#253e37"),
              A(
                e,
                [
                  [t.x, t.y + 1],
                  [t.x, t.y - 12],
                ],
                "#e3bc75",
                3,
              ),
              A(
                e,
                [
                  [t.x, t.y - 7],
                  [t.x, t.y - 9],
                ],
                "#263f38",
                3,
              ),
              D(e, t.x, t.y - 12, 2, 1.3, "#efcf92");
            const n = 7 + 6 * o.flow,
              a = 5.8 * o.flow,
              r = t.x,
              i = t.y - 12,
              s = r + o.cx * n,
              l = i + o.cy * n - a;
            P(
              e,
              [
                [r, i],
                [s, l],
                [s - 3 * o.cx, l + 4.6],
                [r, i + 2.6],
              ],
              "#db9360",
              "#584838",
              0.7,
            );
          }
          if (t.ferryRun) {
            const n = t.ferryRun,
              a = o.x + n.u * o.ux,
              r = o.y + n.u * o.uy;
            if (
              (A(
                e,
                [
                  [a, r],
                  [t.b.x, t.b.y],
                ],
                "#f0c785",
                2,
              ),
              D(e, a, r, 3, 3, "#354d45", "#ffe1a8", 1.4),
              o.flow > 0.1)
            ) {
              const n = t.b.x + 26,
                a = t.b.y - 25,
                r = n + 19 * o.cx * o.flow,
                i = a + 19 * o.cy * o.flow;
              A(
                e,
                [
                  [n, a],
                  [r, i],
                  [r - 5 * o.cx + 3 * o.cy, i - 5 * o.cy - 3 * o.cx],
                ],
                "#f4d9a4",
                1.6,
              );
            }
          }
          e.restore();
        })(b, t, e.ferryChart(t)),
      (t.guyFast || t.flights?.some((e) => e.check)) &&
        (function (e, t) {
          const o = t.flights?.find((e) => e.check),
            n = o?.check || t.guyFast,
            a = o || t.spring?.c;
          if (!n || !a) return;
          const r = o ? Math.max(0, n.rest - Math.hypot(n.x - a.x, n.y - a.y)) : 7;
          e.save(),
            e.beginPath(),
            e.moveTo(n.x, n.y),
            e.quadraticCurveTo((n.x + a.x) / 2, (n.y + a.y) / 2 + Math.min(9, 0.4 * r), a.x, a.y),
            (e.lineWidth = 2),
            (e.strokeStyle = "#eac38a"),
            e.stroke(),
            e.restore();
        })(b, t),
      (function (e) {
        const t = a,
          o = e.b,
          n = e.t;
        if (
          (V !== o || "run" !== e.phase || k.matches) &&
          ((V = o), (Z = 0), (J = 0), (z = -10), (Q = o.x), (X = o.y), "run" !== e.phase || k.matches)
        )
          return;
        const r = -Math.sin(o.a),
          i = Math.cos(o.a);
        if (o.speed > 12 && n - z >= 0.058 && Math.hypot(o.x - Q, o.y - X) >= 1.6) {
          (Z = (Z + 1) % Y.length), (J = Math.min(J + 1, Y.length));
          const e = Y[Z];
          (e.t = n),
            (e.x = o.x - 16 * i),
            (e.y = o.y + 16 * r),
            (e.nx = r),
            (e.ny = i),
            (e.power = Math.min(1, o.speed / 120)),
            (z = n),
            (Q = o.x),
            (X = o.y);
        }
        const s = Y.length;
        for (; J && n - Y[(Z - J + 1 + s) % s].t >= j; ) J--;
        if (J < 2) return;
        for (let e = 0; e < J; e++) {
          const t = Y[(Z - e + s) % s],
            o = (n - t.t) / j;
          (t.spread = 8 + o * (8 + 10 * t.power)), (t.ink = (0.5 + 0.77 * t.power) * (1 - o) * (1 - o));
        }
        const l = o.speed > 12 && n - z < 0.09,
          d = o.x - 15 * i,
          c = o.y + 15 * r;
        t.save(), (t.globalAlpha = 0.74), (t.fillStyle = p);
        for (let e = -1; e <= 1; e += 2) {
          t.beginPath(), l && t.moveTo(d + 9 * e * r, c + 9 * e * i);
          for (let o = 0; o < 2 * J; o++) {
            const n = o < J,
              a = Y[(Z - (n ? o : 2 * J - 1 - o) + s) % s],
              r = e * (a.spread + (n ? a.ink : -a.ink)),
              i = a.x + r * a.nx,
              d = a.y + r * a.ny;
            l || o ? t.lineTo(i, d) : t.moveTo(i, d);
          }
          l && t.lineTo(d + 7 * e * r, c + 7 * e * i), t.closePath(), t.fill();
        }
        t.restore();
      })(t),
      (function (e, t) {
        if (!k.matches && "run" === t.phase && J) {
          e.save(), (e.lineCap = "round");
          for (let o = 0; o < J; o++) {
            const n = (Z - o + Y.length) % Y.length,
              a = Y[n],
              r = (t.t - a.t) / j,
              i = (1 - r) * a.power;
            if (i < 0.04) continue;
            const s = a.nx,
              l = a.ny,
              d = Math.sin(57 * a.t) * (2 + 5 * r),
              c = a.x + s * d - l * r * 11,
              h = a.y + l * d + s * r * 11;
            (e.globalAlpha = 0.5 * i),
              (e.strokeStyle = "#d3f5df"),
              (e.lineWidth = 0.8 + 2 * i),
              e.beginPath(),
              e.moveTo(c - 1.7 * s, h - 1.7 * l),
              e.quadraticCurveTo(c - 2 * l, h + 2 * s, c + 2 * s, h + 2 * l),
              e.stroke(),
              n % 2 == 0 && D(e, c - s * (4 + 8 * r), h - l * (4 + 8 * r), 0.65 + i, 0.65 + i, "#e9fff0");
          }
          e.restore();
        }
      })(b, t),
      (function (e, t) {
        if ("run" !== t.phase || k.matches) te.length = 0;
        else
          for (let o = te.length - 1; o >= 0; o--) {
            const n = te[o],
              a = (t.t - n.start) / n.life;
            if (n.boat !== t.b || a >= 1) {
              te.splice(o, 1);
              continue;
            }
            const r = "deposit" === n.type,
              i = "bump" === n.type || "lost" === n.type,
              s = (i ? 16 : 10) + (r ? 41 : i ? 20 : 16) * (1 - (1 - a) ** 2),
              l = i ? "#ff996a" : r ? "#ffdd7c" : "#fff5bf";
            e.save(),
              e.translate(n.x, n.y),
              (e.globalAlpha = 0.92 * (1 - a)),
              (e.lineCap = "round"),
              e.beginPath();
            for (let t = 0; t < 5; t++) {
              const o = 1.2566 * t + 0.17;
              e.moveTo(Math.cos(o) * s, Math.sin(o) * s * 0.82), e.ellipse(0, 0, s, 0.82 * s, 0, o, o + 0.76);
            }
            (e.lineWidth = 2.7 - 1.8 * a), (e.strokeStyle = l), e.stroke();
            for (let t = 0; t < 9; t++) {
              const o = 2.4 * t,
                n = s * (1.1 + 0.19 * Math.sin(55 * t));
              D(
                e,
                Math.cos(o) * n,
                Math.sin(o) * n * 0.84 - Math.sin(Math.PI * a) * (4 + (t % 3) * 4),
                1.2,
                1.5 + (t % 3) * 0.45,
                t % 3 ? l : "#defff2",
              );
            }
            e.restore();
          }
      })(b, t),
      "run" === t.phase &&
        (t.chafeNear || t.kedgeLine || t.benchWork) &&
        (function (e, t) {
          const o = t.kedgeLine,
            n = t.b,
            a = t.chafeNear,
            r = t.benchWork;
          if (
            (o &&
              (A(
                e,
                [
                  [n.x, n.y],
                  [o.x, o.y],
                ],
                "#203936",
                3,
              ),
              A(
                e,
                [
                  [n.x, n.y],
                  [o.x, o.y],
                ],
                "#e4c488",
                1.35,
              )),
            a)
          ) {
            const o = t.cargo.find((e) => e.id === a.id);
            o &&
              (e.save(),
              e.setLineDash([3, 3]),
              D(e, o.x, o.y, 16, 13, null, "#ffd492", 1.8),
              e.restore(),
              A(
                e,
                [
                  [a.x - 4, a.y - 5],
                  [a.x, a.y],
                  [a.x + 4, a.y - 5],
                ],
                "#f4c17e",
                2,
              ),
              A(
                e,
                [
                  [o.x - 2, o.y - 21],
                  [o.x - 6, o.y - 26],
                ],
                "#ffdda0",
                2,
              ),
              A(
                e,
                [
                  [o.x + 1, o.y - 23],
                  [o.x + 1, o.y - 30],
                ],
                "#ffdda0",
                2,
              ));
          }
          if (r) {
            const o = t.cargo.find((e) => e.id === r.donor);
            o &&
              (e.save(),
              (e.strokeStyle = "#f4d59a"),
              (e.lineWidth = 2.2),
              e.beginPath(),
              e.arc(o.x, o.y, 15, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * (1 - r.left / 2.5)),
              e.stroke(),
              e.restore());
          }
        })(b, t),
      "run" === t.phase &&
        (t.skillEffects?.leads || t.skillEffects?.laybuoy || t.skillEffects?.almanac) &&
        (function (t, o) {
          for (const e of o.outboundPins || [])
            A(
              t,
              [
                [e.x - 4, e.y + 4],
                [e.x, e.y],
                [e.x + 4, e.y + 4],
              ],
              "#dcc9a8",
              1.8,
            ),
              ae(e, o.b) > 65 &&
                W(t, String(e.n), e.x + 6, e.y - 3, {
                  font: "bold 9px ui-monospace,monospace",
                  fill: "#f4dbb8",
                  stroke: "#28463e",
                  width: 2,
                });
          for (const { horizon: n, arc: a } of e.boomReading(o)) {
            t.save(),
              t.setLineDash([4, 5]),
              A(
                t,
                a.map((e) => [e.x, e.y]),
                "#d9d9a5",
                1.55,
              ),
              t.restore();
            for (let e = 2; e < n; e += 2) {
              const o = 3 * e,
                n = a[o],
                r = a[o - 1],
                i = a[o + 1],
                s = i.x - r.x,
                l = i.y - r.y,
                d = Math.hypot(s, l) || 1,
                c = -l / d,
                h = s / d;
              A(
                t,
                [
                  [n.x - 4 * c, n.y - 4 * h],
                  [n.x + 4 * c, n.y + 4 * h],
                ],
                "#eddab0",
                1.35,
              ),
                W(t, "+" + e, n.x + 11 * c, n.y + 11 * h, {
                  font: "bold 8px ui-monospace,monospace",
                  align: "center",
                  fill: "#efd9af",
                  stroke: "#284e44",
                  width: 2,
                });
            }
            const e = a.at(-1);
            D(t, e.x, e.y, 7, 5, null, "#f9e0a8", 1.65),
              W(t, "+" + n + "s", e.x, e.y - 12, {
                font: "bold 10px ui-monospace,monospace",
                align: "center",
                fill: "#ffe5b4",
                stroke: "#27473d",
                width: 2.5,
              });
          }
          for (const n of e.plottedIntercepts(o))
            t.save(),
              t.setLineDash([3, 2]),
              D(t, n.x, n.y, 6, 5, null, "#f1d69c", 1.35),
              t.restore(),
              W(t, n.left + "s", n.x, n.y - 10, {
                font: "bold 9px ui-monospace,monospace",
                align: "center",
                fill: "#f7deaa",
                stroke: "#28483d",
                width: 2.4,
              });
        })(b, t),
      S &&
        (function (e, t, o) {
          e.save(),
            e.translate(t.x, t.y),
            e.setLineDash([5, 5]),
            D(e, 0, 0, t.r, t.r, "#f5d57d12", "#ffe599", 2.6),
            e.setLineDash([]);
          const n = t.r + (k.matches ? 3 : 5 + 2.4 * Math.sin(4 * o));
          for (let t = 0; t < 4; t++)
            e.rotate(Math.PI / 2),
              P(
                e,
                [
                  [n, 0],
                  [n + 6, -4],
                  [n + 6, 4],
                ],
                "#ffdc72",
                g,
                1.4,
              );
          e.restore();
        })(b, S, t.t),
      t.floats.forEach((e) => {
        if (owIn(e.x, e.y, 96)) _(e, o, true);
      }),
      t.mooredTow &&
        (function (e, t, o) {
          const n = t.mooredTow;
          if (!n || "run" !== t.phase) return;
          const a = [n.buoy, ...n.pieces].map((e) => [e.x, e.y]);
          e.save(), e.setLineDash([5, 4]), A(e, a, "#203933", 4.5), A(e, a, "#e9c787", 2), e.restore();
          for (const e of n.pieces) _(e, o, !1);
          for (const [t, o] of [n.pieces[0], n.pieces.at(-1)].entries()) {
            D(e, o.x, o.y, o.r + 5, o.r + 5, null, n.cleared ? "#f0d498" : "#9aa78b", 1.5);
            const a = n.pieces[t ? n.pieces.length - 2 : 1],
              r = o.x - a.x,
              i = o.y - a.y,
              s = Math.hypot(r, i) || 1;
            W(e, t ? "B" : "A", o.x + (r / s) * (o.r + 12), o.y + (i / s) * (o.r + 12) + 4, {
              align: "center",
              font: "bold 11px ui-monospace,monospace",
              stroke: "#27443a",
              width: 3,
              fill: "#f9dda0",
            });
          }
          const r = n.pieces[0].x > n.buoy.x ? -1 : 1;
          W(e, "MOORED · UNPAID", n.buoy.x + 13 * r, n.buoy.y - 11, {
            align: r < 0 ? "right" : "left",
            font: "bold 10px ui-monospace,monospace",
            stroke: "#29453c",
            width: 3,
            fill: "#eed495",
          });
        })(b, t, o),
      (t.skillEffects?.boombrake || t.skillEffects?.highline) &&
        (function (t, o, n) {
          const a = e.salvageMachinery(o);
          if (!a || "run" !== o.phase) return;
          const r = "#edc48b",
            i = "#dec99c79",
            s = "#213738",
            l = (e, o, n, a) =>
              A(
                t,
                [
                  [e.x, e.y],
                  [o.x, o.y],
                ],
                n,
                a,
              );
          if (a.wheels) {
            const n = e.boomBrakeGuide(o);
            for (const [e, d] of a.wheels.entries()) {
              const c = a.brake?.idx === e,
                h = a.rig?.idx === e,
                f = c || h || (n?.idx === e && n.ready),
                u = o.floats.find((e) => e.id === d.id && e.eddy);
              if (u || c) {
                if (
                  (t.save(),
                  t.setLineDash([4, 5]),
                  D(t, d.x, d.y, 34, 34, null, f ? r : i, f ? 2 : 1.2),
                  t.setLineDash([]),
                  D(t, d.x + 2, d.y + 4, 15, 8, s),
                  P(
                    t,
                    [
                      [d.x - 10, d.y + 1],
                      [d.x - 9, d.y - 8],
                      [d.x + 8, d.y - 8],
                      [d.x + 10, d.y + 1],
                    ],
                    "#ae7753",
                    s,
                    1.6,
                  ),
                  A(
                    t,
                    [
                      [d.x - 7, d.y - 5],
                      [d.x + 6, d.y - 5],
                    ],
                    r,
                    1.6,
                  ),
                  A(
                    t,
                    [
                      [d.x - 5, d.y - 4],
                      [d.x - 2, d.y - 1],
                    ],
                    s,
                    1.3,
                  ),
                  A(
                    t,
                    [
                      [d.x + 1, d.y - 4],
                      [d.x + 4, d.y - 1],
                    ],
                    s,
                    1.3,
                  ),
                  D(t, d.x, d.y - 6, 4, 4, "#c3986e", s, 1.4),
                  u && (c || h))
                ) {
                  const e = c ? 1 : 1 - a.rig.left,
                    o = { x: d.x + (u.x - d.x) * e, y: d.y + (u.y - d.y) * e };
                  l({ x: d.x, y: d.y - 4 }, o, s, 3.5),
                    l({ x: d.x, y: d.y - 4 }, o, r, 1.7),
                    c && D(t, u.x, u.y, 23, 18, null, "#f1d39e", 1.9);
                }
                t.restore();
              }
            }
          }
          if (a.pads) {
            const d = e.highlineGuide(o),
              [c, h] = a.pads;
            t.save(),
              t.setLineDash([5, 4]),
              l({ x: c.x, y: c.y - 11 }, { x: h.x, y: h.y - 11 }, s, 4),
              l({ x: c.x, y: c.y - 11 }, { x: h.x, y: h.y - 11 }, "carry" === d?.mode ? r : i, 1.9),
              t.setLineDash([]);
            for (const [e, o] of a.pads.entries()) {
              const n = (d?.idx === e && d.ready) || a.arrival?.idx === e;
              D(t, o.x, o.y, 43, 43, null, n ? r : i, n ? 2 : 1.2),
                D(t, o.x + 13, o.y + 4, 11, 5, s),
                A(
                  t,
                  [
                    [o.x + 7, o.y + 4],
                    [o.x + 7, o.y - 11],
                    [o.x - 1, o.y - 11],
                  ],
                  s,
                  5,
                ),
                A(
                  t,
                  [
                    [o.x + 7, o.y + 4],
                    [o.x + 7, o.y - 11],
                    [o.x - 1, o.y - 11],
                  ],
                  "#daad77",
                  2.5,
                ),
                P(
                  t,
                  [
                    [o.x + 7, o.y - 11],
                    [o.x + 16, o.y - 16],
                    [o.x + 14, o.y - 8],
                    [o.x + 7, o.y - 7],
                  ],
                  n ? "#e9bb7a" : "#ae7753",
                  s,
                  1,
                );
            }
            if (a.rig) {
              const e = a.pads[a.rig.idx],
                t = o.cargo.at(-1),
                n = Math.max(0, 1 - a.rig.left / 1.4);
              t && l({ x: e.x, y: e.y }, { x: e.x + (t.x - e.x) * n, y: e.y + (t.y - e.y) * n }, r, 2);
            }
            if (a.lift) {
              const e = a.lift.c,
                o = a.lift.height;
              D(t, e.x + 6, e.y + 7, e.r, 6, "#161f25a0"),
                l({ x: e.x, y: e.y - o - 14 }, { x: e.x, y: e.y - o - 3 }, r, 1.7),
                D(t, e.x, e.y - o - 13, 3, 3, r, s, 0.9),
                _({ ...e, y: e.y - o }, n, !1);
            }
            t.restore();
          }
        })(b, t, o),
      "run" === t.phase &&
        t.skillEffects?.grapnel &&
        (function (t, o) {
          const n = o.b.x + 17 * Math.cos(o.b.a),
            a = o.b.y + 17 * Math.sin(o.b.a),
            r = o.grapnelLine,
            i = r ? o.floats.find((e) => e.id === r.id) : e.grapnelTarget(o);
          if (!i) return;
          t.save(),
            (t.strokeStyle = r ? "#f6dda2" : "rgba(255,224,164,.70)"),
            (t.lineWidth = r ? 1.6 : 1.25),
            t.setLineDash(r ? [] : [3, 4]);
          const s = r && r.windup > 0 ? 1 - r.windup / 0.32 : 1;
          t.beginPath(),
            t.moveTo(n, a),
            t.lineTo(n + (i.x - n) * s, a + (i.y - a) * s),
            t.stroke(),
            t.setLineDash([]),
            t.beginPath(),
            t.arc(i.x, i.y, i.r + 5, 0.15 * Math.PI, 0.85 * Math.PI),
            t.stroke(),
            t.beginPath(),
            t.arc(i.x, i.y, i.r + 5, 1.15 * Math.PI, 1.85 * Math.PI),
            t.stroke(),
            t.restore();
        })(b, t),
      "run" === t.phase &&
        t.warrant &&
        (function (t, o) {
          if (!o.warrant) return;
          const n = e.warrantStatus(o);
          if (!n || n.failed || n.paid) return;
          const a = n.ids[n.step],
            r = o.floats.find((e) => e.id === a) || o.cargo.find((e) => e.id === a);
          if (!r) return;
          const i = r.r + 10;
          t.save(),
            (t.strokeStyle = "#fff0ba"),
            (t.fillStyle = "#fff0ba"),
            (t.lineWidth = 1.6),
            t.beginPath(),
            t.moveTo(r.x - i, r.y - 6),
            t.lineTo(r.x - i, r.y - i),
            t.lineTo(r.x - 6, r.y - i),
            t.moveTo(r.x + 6, r.y - i),
            t.lineTo(r.x + i, r.y - i),
            t.lineTo(r.x + i, r.y - 6),
            t.moveTo(r.x - i, r.y + 6),
            t.lineTo(r.x - i, r.y + i),
            t.lineTo(r.x - 6, r.y + i),
            t.moveTo(r.x + 6, r.y + i),
            t.lineTo(r.x + i, r.y + i),
            t.lineTo(r.x + i, r.y + 6),
            t.stroke(),
            (t.font = "bold 13px monospace"),
            (t.textAlign = "center"),
            t.fillText(n.step + 1, r.x, r.y - i - 5),
            t.restore();
        })(b, t),
      i ||
        (function (t) {
          const o = a,
            n = t.b,
            r = Math.cos(n.a),
            i = Math.sin(n.a);
          if (t.hipSide && t.cargo[0]) {
            const e = t.cargo[0],
              a = e.x - n.x,
              s = e.y - n.y,
              l = Math.hypot(a, s) || 1,
              d = t.quarterWork ? a / l : -i * t.hipSide,
              c = t.quarterWork ? s / l : r * t.hipSide;
            for (const t of [-1, 1]) {
              const a = n.x + 12 * t * r + 7 * d,
                s = n.y + 12 * t * i + 7 * c,
                l = e.x - 6 * t * r - d * e.r * 0.54,
                h = e.y - 6 * t * i - c * e.r * 0.54;
              A(
                o,
                [
                  [a, s],
                  [l, h],
                ],
                "#1a3935",
                4,
              ),
                A(
                  o,
                  [
                    [a, s],
                    [l, h],
                  ],
                  "#f9d58e",
                  1.9,
                );
            }
            return;
          }
          if (t.skimNet) {
            const e = t.skimNet,
              a = e.point,
              s = e.radius,
              l = 1 - e.rig,
              d = { x: n.x - 13 * r, y: n.y - 13 * i },
              c = { x: d.x + (a.x - d.x) * l, y: d.y + (a.y - d.y) * l };
            if (
              (A(
                o,
                [
                  [d.x, d.y],
                  [c.x, c.y],
                ],
                "#e5ca8e",
                1.7,
              ),
              l > 0.08)
            ) {
              o.save(),
                o.translate(c.x, c.y),
                o.rotate(n.a + 0.5 * e.side),
                D(o, 0, 0, s * l, s * l * 0.68, "#91c4ad28", "#e3d4a1", 1.8);
              for (const e of [-0.6, -0.3, 0, 0.3, 0.6])
                A(
                  o,
                  [
                    [e * s * l, -s * l * 0.55],
                    [e * s * l, s * l * 0.55],
                  ],
                  "#a9bf9f",
                  0.85,
                );
              for (const e of [-0.38, 0, 0.38])
                A(
                  o,
                  [
                    [-s * l * 0.8, e * s * l],
                    [s * l * 0.8, e * s * l],
                  ],
                  "#a9bf9f",
                  0.85,
                );
              o.restore();
            }
          }
          if ((t.pushFork || t.forkWork) && 1 === t.cargo.length) {
            const e = t.cargo[0],
              a = n.a,
              r = [-Math.sin(a), Math.cos(a)],
              i = { x: n.x + 13 * Math.cos(a), y: n.y + 13 * Math.sin(a) };
            for (const t of [-4, 4])
              A(
                o,
                [
                  [i.x + r[0] * t, i.y + r[1] * t],
                  [e.x + r[0] * t, e.y + r[1] * t],
                ],
                "#edcd8f",
                2.4,
              );
            return;
          }
          if ((t.crossbeam || t.beamWork) && 2 === t.cargo.length) {
            const [e, a] = t.cargo,
              s = (e.x + a.x) / 2,
              l = (e.y + a.y) / 2,
              d = [n.x - 21 * r, n.y - 21 * i],
              c = e.warned || a.warned ? "#fa9167" : "#efca80";
            return (
              A(o, [d, [s, l]], "#213631", 4),
              A(o, [d, [s, l]], c, 1.8),
              A(
                o,
                [
                  [e.x, e.y],
                  [a.x, a.y],
                ],
                "#243735",
                5.5,
              ),
              A(
                o,
                [
                  [e.x, e.y],
                  [a.x, a.y],
                ],
                c,
                2,
              ),
              void D(o, s, l, 4, 4, c, "#29463a", 1.3)
            );
          }
          let s = n.x - 21 * r,
            l = n.y - 21 * i,
            d = 0;
          if (t.snatchBlock) {
            const e = t.snatchBlock;
            A(
              o,
              [
                [s, l],
                [e.x, e.y],
              ],
              "#243d36",
              3.5,
            ),
              A(
                o,
                [
                  [s, l],
                  [e.x, e.y],
                ],
                "#e9cc94",
                1.7,
              ),
              D(o, e.x, e.y, 5.3, 4, "#dca763", "#34443b", 1.7),
              (s = e.x),
              (l = e.y);
          }
          o.save(), (o.lineCap = "round");
          for (let n = 0; n < t.cargo.length; n++) {
            const a = t.cargo[n];
            if (a.cradled) continue;
            const c = 0 === d,
              h = a.x - s,
              f = a.y - l,
              u = Math.hypot(h, f),
              y = t.longLead || t.cargo[0]?.cradled ? e.towRest(t, d, a) : c ? 34 : 27 + 0.22 * a.r;
            d++;
            const g = (c ? Math.hypot(h - 6 * r, f - 6 * i) : u) - y,
              m = a.snag > 0.14;
            if (u > 1) {
              const e = m ? 0 : Math.min(10, 0.3 * u, 0.72 * Math.max(0, -g));
              if (
                (o.beginPath(),
                o.moveTo(s, l),
                o.quadraticCurveTo((s + a.x) / 2 - (f / u) * e, (l + a.y) / 2 + (h / u) * e, a.x, a.y),
                (o.strokeStyle = "#203c37"),
                (o.lineWidth = 4),
                o.stroke(),
                (o.strokeStyle = m ? "#fa9167" : c && t.longLead ? "#a9ddd1" : "#efd093"),
                (o.lineWidth = 2),
                o.stroke(),
                o.save(),
                o.setLineDash([1, 5]),
                (o.lineWidth = 1.5),
                (o.strokeStyle = m ? "#ae3926" : "#947140"),
                o.stroke(),
                o.restore(),
                n === t.cargo.length - 1 && g > 1.5 && !m && !k.matches && "run" === t.phase)
              ) {
                const e = Math.min(1, (g - 1.5) / 6),
                  t = a.r;
                o.save(),
                  o.translate(a.x, a.y),
                  o.rotate(Math.atan2(-f, -h)),
                  (o.globalAlpha = 0.18 + 0.39 * e),
                  (o.strokeStyle = p),
                  (o.lineWidth = 1.35),
                  o.beginPath();
                for (let n = -1; n <= 1; n += 2)
                  o.moveTo(3, n * t * 0.67),
                    o.quadraticCurveTo(0.6 * -t, n * t * 0.92, -t * (0.9 + 0.55 * e), n * (t + 2));
                o.stroke(), o.restore();
              }
            }
            (s = a.x), (l = a.y);
          }
          o.restore();
        })(t),
      !i)
    )
      for (const e of t.cargo)
        if (!e.cradled) {
          if (t.liftBag?.id === e.id || t.liftWork?.id === e.id) {
            const o = t.liftBag ? 1 : 1 - t.liftWork.left / 2.2,
              n = e.a || 0,
              a = 0.78 * e.r + 5 * o;
            b.save(), b.translate(e.x, e.y), b.rotate(n);
            for (const t of [-1, 1])
              D(b, 0, t * a, 0.93 * e.r, 3 + 3 * o, "#d6ac69", "#564937", 1.1),
                A(
                  b,
                  [
                    [0.55 * -e.r, t * (a + 3)],
                    [0.55 * -e.r, t * (a - 3)],
                    [0.55 * e.r, t * (a - 3)],
                    [0.55 * e.r, t * (a + 3)],
                  ],
                  "#f2df9d",
                  1.15,
                );
            b.restore();
          }
          _(e, o, !1);
        }
    if (
      ("run" === t.phase &&
        (t.turnRun || t.packetWatch) &&
        (function (t, o) {
          const n = e.packetPose(o, !0);
          if (n) {
            t.save(), t.translate(n.x, n.y), t.rotate(n.a);
            const e = Math.sin(6 * o.t);
            for (const o of [-1, 1])
              A(
                t,
                [
                  [-15, 6 * o],
                  [-24, o * (8.8 + e)],
                  [-30, 11 * o],
                ],
                "#ccd9c795",
                1.2,
              );
            P(
              t,
              [
                [-16, -6],
                [-8, -8],
                [8, -6],
                [18, 0],
                [8, 6],
                [-8, 8],
                [-16, 6],
              ],
              "#d4d1ae",
              "#283a35",
              1.8,
            ),
              P(
                t,
                [
                  [-13, -4],
                  [1, -5],
                  [6, 0],
                  [1, 5],
                  [-13, 4],
                ],
                "#855148",
                "#36413a",
                1.35,
              ),
              A(
                t,
                [
                  [2, 5],
                  [7, 4],
                  [11, 2],
                ],
                "#f2cf7c",
                3.3,
              );
            for (const e of [3, 7])
              A(
                t,
                [
                  [e, 4],
                  [e + 1.4, 5.8],
                ],
                "#33433e",
                1.5,
              );
            if (
              (n.off ||
                n.bend ||
                (t.setLineDash([3.2, 4]),
                A(
                  t,
                  [
                    [-22, 30],
                    [19, 30],
                  ],
                  "#f8d888",
                  2,
                ),
                t.setLineDash([]),
                A(
                  t,
                  [
                    [-10, 28],
                    [-10, 32],
                    [-6, 32],
                  ],
                  "#f2d8a0",
                  1.2,
                ),
                A(
                  t,
                  [
                    [10, 28],
                    [10, 32],
                    [6, 32],
                  ],
                  "#f2d8a0",
                  1.2,
                )),
              t.restore(),
              !n.off &&
                !o.packetOrder &&
                Math.hypot(o.b.x - n.x, o.b.y - n.y) < 180 &&
                W(t, "PILOT", n.x, n.y - 18, {
                  align: "center",
                  font: "bold 9px ui-monospace,monospace",
                  stroke: "#294341",
                  width: 2.5,
                }),
              o.packetOrder)
            ) {
              const e = o.packetOrder.hold / (o.skillEffects.pilotladder || 1),
                a = o.b,
                r = a.x - n.x,
                i = a.y - n.y,
                s = r * Math.cos(n.a) + i * Math.sin(n.a),
                l = -r * Math.sin(n.a) + i * Math.cos(n.a),
                d = Math.atan2(Math.sin(a.a - n.a), Math.cos(a.a - n.a));
              W(
                t,
                n.bend
                  ? "LADDER IN"
                  : l < 19 || l > 43
                    ? "STRIPED SIDE"
                    : s > 26
                      ? "FALL BACK"
                      : s < -26
                        ? "CLOSE UP"
                        : Math.abs(d) > 0.315
                          ? "RUN PARALLEL"
                          : a.speed > n.rate + 11
                            ? "EASE ENGINE"
                            : a.speed < n.rate - 11
                              ? "MORE WAY"
                              : "HOLD STATION",
                n.x,
                n.y - 22,
                { align: "center", font: "bold 9px ui-monospace,monospace", stroke: "#294341", width: 2.5 },
              ),
                e &&
                  (A(
                    t,
                    [
                      [n.x - 13, n.y - 17],
                      [n.x + 13, n.y - 17],
                    ],
                    "#243e3e",
                    2.6,
                  ),
                  A(
                    t,
                    [
                      [n.x - 13, n.y - 17],
                      [n.x - 13 + 26 * e, n.y - 17],
                    ],
                    "#f4cf7a",
                    2.6,
                  ));
            }
          }
          if (o.turnRun) {
            const e = o.turnRun,
              n = o.b;
            A(
              t,
              [
                [e.x, e.y],
                [n.x, n.y],
              ],
              "#263c39",
              3,
            ),
              A(
                t,
                [
                  [e.x, e.y],
                  [n.x, n.y],
                ],
                "#ead593",
                1.4,
              ),
              t.save(),
              t.setLineDash([3, 5]),
              t.beginPath(),
              t.arc(e.x, e.y, e.r, e.a, e.a + e.side * Math.min(e.left, 0.65), e.side < 0),
              (t.strokeStyle = "#e7d3a18c"),
              (t.lineWidth = 1.1),
              t.stroke(),
              t.restore();
          }
        })(b, t),
      "run" === t.phase && (t.sweepRun || t.skillEffects?.soundlead) && ne(b, t),
      t.spring)
    ) {
      const e = t.map.sling.post,
        n = t.spring.c;
      A(
        b,
        [
          [e.x, e.y],
          [n.x, n.y],
        ],
        t.map.sling.colour,
        2.3,
      ),
        _(n, o, !1);
    }
    for (const e of t.flights || []) _(e, o, !1);
    if (t.map.sling && "run" === t.phase) {
      const o = e.castGuide?.(t),
        n = t.map.sling.colour || "#f1ce7e",
        a = o?.from,
        r = o?.to;
      if (a && r) {
        const e = Array.isArray(a) ? a : [a.x, a.y],
          t = Array.isArray(r) ? r : [r.x, r.y];
        e.concat(t).every(Number.isFinite) &&
          (b.setLineDash([6, 6]),
          A(b, [e, t], o.ready ? n : "#e8e0ab77", o.ready ? 2.7 : 1.6),
          b.setLineDash([]),
          D(b, t[0], t[1], 5, 5, null, o.ready ? n : "#e8e0ab77", 1.6));
      }
    }
    if (
      ((function (e, t) {
        const o = a,
          n = "run" === t.phase ? Math.min(1, e.speed / 105) : 0,
          r = k.matches ? 0 : t.t;
        if (
          (o.save(),
          o.translate(e.x, e.y),
          (o.lineJoin = "round"),
          (o.lineCap = "round"),
          D(o, 1, 5, 20, 12, "#032e3380"),
          o.rotate(e.a),
          n > 0.1)
        )
          for (const e of [-1, 1]) {
            o.save(), o.scale(1, e), (o.globalAlpha = 0.42 + 0.45 * n);
            const t = 8 + 19 * n + Math.sin(8 * r) * n * 1.9;
            o.beginPath(),
              o.moveTo(26, 1),
              o.quadraticCurveTo(21, 12, 10, 14),
              o.quadraticCurveTo(3, 16, 8 - t, 17 + 4 * n),
              o.quadraticCurveTo(-1, 13, 13, 10),
              o.closePath(),
              (o.fillStyle = "#d8f7dd"),
              o.fill(),
              o.restore();
          }
        o.beginPath(),
          o.moveTo(-22, -8),
          o.quadraticCurveTo(-21, -13, -13, -14),
          o.lineTo(7, -14),
          o.quadraticCurveTo(17, -14, 26, 0),
          o.quadraticCurveTo(17, 14, 7, 14),
          o.lineTo(-13, 14),
          o.quadraticCurveTo(-21, 13, -22, 8),
          o.closePath(),
          (o.fillStyle = "#dc5b33"),
          o.fill(),
          (o.lineWidth = 2.5),
          (o.strokeStyle = "#152e31"),
          o.stroke(),
          o.beginPath(),
          o.moveTo(-19, -8),
          o.lineTo(-13, -11.6),
          o.lineTo(7, -11.6),
          o.quadraticCurveTo(16, -11.8, 23, 0),
          o.lineTo(20, 2),
          (o.strokeStyle = "#ffb976"),
          (o.lineWidth = 2.2),
          o.stroke(),
          P(
            o,
            [
              [19, 0],
              [11, -9],
              [-12, -9],
              [-18, -6],
              [-18, 6],
              [-12, 9],
              [11, 9],
            ],
            "#a15c38",
            "#502f26",
            1.3,
          );
        for (const e of [-5, 0, 5])
          A(
            o,
            [
              [-16, e],
              [-4, e],
            ],
            "#edab65",
            1,
          );
        for (const e of [-13, 13]) {
          for (const t of [-12, 0, 11])
            D(o, t, e, 3.25, 2.1, "#142e33"),
              A(
                o,
                [
                  [t - 1.2, e - 0.65],
                  [t + 0.5, e - 0.65],
                ],
                "#678481",
                0.9,
              );
          D(o, 6, 0.82 * e, 1.65, 1.45, e > 0 ? "#90f1bb" : "#ff7550", g, 0.8);
        }
        P(
          o,
          [
            [-5, -7],
            [10, -8],
            [14, -4],
            [14, 4],
            [10, 8],
            [-5, 7],
          ],
          "#faf0c7",
          g,
          1.45,
        ),
          P(
            o,
            [
              [8, -6],
              [12, -4.5],
              [12, 4.5],
              [8, 6],
            ],
            "#326470",
            g,
            0.9,
          ),
          A(
            o,
            [
              [8, 0],
              [12, 0],
            ],
            u,
            1.2,
          );
        for (const e of [-5, 5])
          A(
            o,
            [
              [-2, e],
              [5, e],
            ],
            "#396269",
            2.3,
          );
        A(
          o,
          [
            [-1, -1.8],
            [4, -1.8],
          ],
          "#dcc391",
          1.1,
        ),
          D(o, -10, 0, 4.7, 4.7, "#4d3524", g, 1),
          D(o, -10, -0.8, 3.45, 3.45, "#293e41", "#ffc086", 1.45),
          D(o, -21, 0, 3, 3, "#f7deb0", g, 1.4),
          t.cool > 0 &&
            ((o.globalAlpha = Math.min(1, 2.4 * t.cool)),
            (o.strokeStyle = "#ff986d"),
            (o.lineWidth = 2),
            o.beginPath(),
            o.ellipse(0, 0, 28, 18, 0, 0, 2 * Math.PI),
            o.stroke()),
          o.restore();
      })(t.b, t),
      (t.rollerShoe || t.quantRig) &&
        (function (e, t) {
          const o = t.b,
            n = t.rollerShoe,
            a = t.quantRig;
          if (n || a) {
            if ((e.save(), e.translate(o.x, o.y), e.rotate(a ? a.a : o.a), n)) {
              const t = 13 * n.side;
              A(
                e,
                [
                  [-10, t],
                  [9, t],
                ],
                "#152e30",
                6,
              ),
                A(
                  e,
                  [
                    [-10, t],
                    [9, t],
                  ],
                  "#c88944",
                  3,
                );
              for (const o of [-8, 0, 8])
                D(e, o, t, 2.4, 3.4, "#f0c78b", "#192c2a", 0.9),
                  A(
                    e,
                    [
                      [o - 1, t],
                      [o + 1, t],
                    ],
                    "#5c5844",
                    1,
                  );
              "riding" === n.mode &&
                A(
                  e,
                  [
                    [8, t],
                    [-4, t + 5 * n.side],
                    [-16, t + 3 * n.side],
                  ],
                  "#dfdfb5",
                  1.25,
                );
            }
            if (a) {
              const t = a.drive > 0 ? -a.side : a.side,
                o = a.drive > 0,
                n = a.beat >= 0.4 && a.beat <= 1.45,
                r = o || n ? "#ffe18f" : "#b4c6b9",
                i = o ? 18 * (1 - a.drive / 0.7) : 0;
              A(
                e,
                [
                  [6, 4 * t],
                  [-2 - i, 26 * t],
                ],
                "#23352e",
                4.2,
              ),
                A(
                  e,
                  [
                    [6, 4 * t],
                    [-2 - i, 26 * t],
                  ],
                  "#ddc593",
                  2.1,
                ),
                o
                  ? D(e, -2 - i, 26 * t, 6, 2.7, null, "#e0d5a8", 1.1)
                  : (A(
                      e,
                      [
                        [0, 26 * t],
                        [0, 44 * t],
                      ],
                      "#223d37",
                      5,
                    ),
                    A(
                      e,
                      [
                        [0, 26 * t],
                        [0, 44 * t],
                      ],
                      r,
                      2,
                    ),
                    P(
                      e,
                      [
                        [0, 49 * t],
                        [-4, 41 * t],
                        [4, 41 * t],
                      ],
                      r,
                    ));
            }
            if ((e.restore(), a && !a.drive)) {
              const t = o.x - 23,
                n = o.y + 54,
                r = 46;
              A(
                e,
                [
                  [t, n],
                  [t + r, n],
                ],
                "#152d32",
                5,
              ),
                A(
                  e,
                  [
                    [t + (0.4 * r) / 1.65, n],
                    [t + (1.45 * r) / 1.65, n],
                  ],
                  "#f1d28a",
                  3,
                );
              const i = t + r * Math.min(1, a.beat / 1.65);
              A(
                e,
                [
                  [i, n - 4],
                  [i, n + 4],
                ],
                "#f7f0d8",
                2,
              );
            }
          }
        })(b, t),
      t.scullSet &&
        (function (t, o) {
          const n = e.scullGuide(o);
          if ("work" !== n?.mode) return;
          const a = o.b;
          t.save(), t.translate(a.x, a.y), t.rotate(n.a);
          for (const e of [-1, 1]) {
            const a = Math.sign(n.stroke) === e && Math.abs(n.stroke) > 0.04,
              r = a ? "#ffd784" : "#f7e0af";
            if (
              (A(
                t,
                [
                  [3, 15 * e],
                  [3, 46 * e],
                ],
                "#193a3b",
                5.5,
              ),
              A(
                t,
                [
                  [3, 15 * e],
                  [3, 46 * e],
                ],
                r,
                2.2,
              ),
              P(
                t,
                [
                  [3, 49 * e],
                  [-3, 40 * e],
                  [9, 40 * e],
                ],
                r,
                g,
                1.1,
              ),
              a)
            ) {
              const n = (1.9 * o.t) % 1;
              for (let o = 0; o < 3; o++)
                D(t, 3 - 2 * o, e * (24 + 7 * o), 4 + 5 * n, 10 + 5 * n, null, "#e1d5a88c", 1.15);
            }
          }
          t.restore();
        })(b, t),
      t.lugUp &&
        (function (t, o) {
          const n = e.lugGuide(o);
          if (!n?.up) return;
          const a = o.b,
            r = a.a,
            i = -Math.sin(r),
            s = Math.cos(r),
            l = Math.cos(r),
            d = Math.sin(r),
            c = (e, t) => [a.x + l * e + i * t, a.y + d * e + s * t],
            h = n.side * (3 + 8 * n.fill);
          t.save(),
            P(t, [c(6, -1), c(4, h), c(-12, 0.74 * h), c(-5, 0)], "#e6b783", "#614532", 0.9),
            A(t, [c(2, 0), c(-2, 0.92 * h)], "#9e6d4c", 0.8),
            A(t, [c(7, 0), c(-13, 0.75 * h)], "#594534", 1.25);
          const f = a.x,
            u = a.y - 28,
            p = Math.cos(n.down),
            y = Math.sin(n.down),
            g = (e, t) => [f + e * p - t * y, u + e * y + t * p];
          A(
            t,
            [
              [f, u + 9],
              [f, u],
            ],
            "#463e32",
            2.8,
          ),
            A(
              t,
              [
                [f, u + 9],
                [f, u],
              ],
              "#f4e2b7",
              1.3,
            ),
            P(t, [g(0, -3.7), g(15, 0), g(6.5, 2.2), g(0, 3.7)], "#ef8c6b", "#f6dfaa", 0.85),
            A(t, [g(2.7, -2.7), g(2.7, 2.7)], "#7a513e", 0.85),
            t.restore();
        })(b, t),
      t.stropOn &&
        (function (e, t) {
          const o = t.stropOn,
            n = t.cargo[0];
          if (!o || !n) return;
          e.save();
          const a = o.r - 3;
          e.setLineDash([2, 4]),
            e.beginPath(),
            e.arc(o.x, o.y, a, o.a - 0.48, o.a + 0.48),
            (e.strokeStyle = "#ffe1a4"),
            (e.lineWidth = 2.1),
            e.stroke(),
            e.setLineDash([]);
          const r = (e) => [o.x + a * Math.cos(o.a + e), o.y + a * Math.sin(o.a + e)];
          for (const t of [-1, 1])
            A(
              e,
              [
                r(0.37 * t),
                r(0.5 * t),
                [r(0.47 * t)[0] + 3 * Math.cos(o.a), r(0.47 * t)[1] + 3 * Math.sin(o.a)],
              ],
              "#efcb7d",
              1.5,
            );
          D(e, n.x, n.y, n.r + 2, n.r + 2, null, "#f4d690", 1.3), e.restore();
        })(b, t),
      !i &&
        (t.cradleWork || t.drumWork || t.cargo[0]?.cradled) &&
        (function (e, t) {
          const o = t.b,
            n = t.cargo.find((e) => e.cradled),
            a = t.cradleWork;
          if (n) {
            e.save(), e.translate(o.x, o.y), e.rotate(o.a);
            const t = -6;
            (e.fillStyle = "#6c5432"),
              e.fillRect(t - 4, -4, 8, 8),
              (e.fillStyle = "#dfb35e"),
              e.fillRect(t - 3, -3, 6, 6),
              (e.strokeStyle = "#ffe0ac"),
              (e.lineWidth = 1),
              e.beginPath(),
              e.moveTo(t - 4, -2),
              e.lineTo(t + 4, 2),
              e.moveTo(t - 4, 2),
              e.lineTo(t + 4, -2),
              e.stroke(),
              e.restore();
          }
          if (a || t.drumWork) {
            const n = a ? a.elapsed / a.seconds : 1 - t.drumWork.left / 1.2;
            e.save(),
              (e.strokeStyle = "#e2dd97"),
              (e.lineWidth = 1.8),
              e.beginPath(),
              e.arc(o.x, o.y, 18, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * n),
              e.stroke(),
              e.restore();
          }
        })(b, t),
      ee.length &&
        (function (e, t, o) {
          for (let n = ee.length - 1; n >= 0; n--) {
            const a = ee[n],
              r = Math.max(0, o - a.start);
            if (a.boat !== t.b || k.matches || r >= 0.68) {
              ee.splice(n, 1);
              continue;
            }
            const { o: i } = a,
              s = Math.min(1, r / 0.48),
              l = s * s * (3 - 2 * s),
              d = 4 * s * (1 - s),
              c = i.x + (a.x - i.x) * l,
              h = i.y + (a.y - i.y) * l,
              f = Math.max(0, (r - 0.48) / 0.2);
            e.save(),
              !i.cradled &&
                s < 0.55 &&
                (e.save(),
                (e.globalAlpha = 0.65 * (1 - s / 0.55)),
                D(e, i.x, i.y + 4, 11 + 22 * s, 6 + 12 * s, null, p, 1.7),
                e.restore()),
              (e.globalAlpha = 1 - f * f);
            const y = 27 * d + 2 * Math.sin(Math.min(1, 2 * f) * Math.PI),
              g = 1 + 0.09 * d - (i.cradled ? 0.64 * (1 - s) ** 4 : 0) - 0.48 * f ** 2;
            if ((_({ ...i, x: c, y: h }, o, !1, { height: y, travel: l, scale: g }), f > 0)) {
              e.globalAlpha = 1 - f;
              for (const t of [-1, 1])
                A(
                  e,
                  [
                    [c + t * (12 + 6 * f), h + 6],
                    [c + t * (17 + 7 * f), h + 3],
                  ],
                  u,
                  1.8,
                );
            }
            e.restore();
          }
        })(b, t, n),
      (t.handHooks || t.tongsWork) &&
        (function (t, o) {
          const n = o.handWork,
            a = o.handHooks && (n ? o.floats.find((e) => e.id === n.id) : e.handTarget(o)),
            r = o.tongsWork,
            i = r && o.cargo.find((e) => e.id === r.id),
            s = a || i;
          if (!s) return;
          const l = n ? 1 - n.left / n.seconds : i ? 1 - r.left / 2 : 1,
            d = s.r + 5;
          t.save(),
            (t.strokeStyle = "#f6dda2"),
            (t.lineWidth = 1.7),
            n || i || t.setLineDash([5, 3]),
            t.beginPath(),
            t.arc(s.x, s.y, d, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * l),
            t.stroke(),
            t.restore();
        })(b, t),
      "run" === t.phase &&
        t.drogue &&
        (function (t, o) {
          const n = "#edca87",
            a = "#263c3d",
            r = e.drogueGuide(o);
          if ("set" === r?.mode && r.point && r.cargo) {
            const e = r.point,
              o = r.cargo,
              i = -e.uy,
              s = e.ux,
              l = { x: e.x + 12 * e.ux, y: e.y + 12 * e.uy };
            A(
              t,
              [
                [o.x, o.y],
                [e.x, e.y],
              ],
              a,
              4,
            ),
              A(
                t,
                [
                  [o.x, o.y],
                  [e.x, e.y],
                ],
                r.taut ? "#ec9273" : n,
                1.8,
              ),
              P(
                t,
                [
                  [e.x + 8 * i, e.y + 8 * s],
                  [l.x + 3 * i, l.y + 3 * s],
                  [l.x - 3 * i, l.y - 3 * s],
                  [e.x - 8 * i, e.y - 8 * s],
                ],
                "#a77356",
                a,
                1.7,
              ),
              A(
                t,
                [
                  [e.x - 8 * i, e.y - 8 * s],
                  [e.x + 8 * i, e.y + 8 * s],
                ],
                n,
                1.8,
              ),
              A(
                t,
                [
                  [e.x, e.y],
                  [l.x, l.y],
                ],
                "#f5d19790",
                1.2,
              );
          }
        })(b, t),
      "run" === t.phase &&
        (t.shuntWork || t.skillEffects?.collar) &&
        (function (t, o) {
          const n = o.shuntWork,
            a = o.collarJob;
          if (n) {
            const e = o.cargo.slice(-2),
              a = n.elapsed / n.seconds;
            t.save(),
              t.setLineDash([3, 6]),
              D(t, n.x, n.y, Math.hypot(n.dx, n.dy), Math.hypot(n.dx, n.dy), null, "#dfbd796e", 1.5),
              t.restore();
            for (const o of e)
              t.save(),
                t.beginPath(),
                t.arc(o.x, o.y, o.r + 5, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * a),
                (t.strokeStyle = "#ffd899"),
                (t.lineWidth = 2.2),
                t.stroke(),
                t.restore();
          }
          if (a) {
            const e = o.cargo[0],
              n = o.map.sling.post;
            A(
              t,
              [
                [e.x, e.y],
                [n.x, n.y],
              ],
              "#ebc58f",
              1.7,
            ),
              t.save(),
              t.beginPath(),
              t.arc(e.x, e.y, e.r + 6, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * (1 - a.left / a.seconds)),
              (t.strokeStyle = "#f9daa0"),
              (t.lineWidth = 2),
              t.stroke(),
              t.restore();
          } else if (o.skillEffects?.collar) {
            const n = e.collarCargo(o);
            if (!n) return;
            if (
              (t.save(),
              t.setLineDash([2, 5]),
              D(t, n.x, n.y, n.r + 5, n.r + 8, null, "#e0d992", 1.6),
              t.restore(),
              1 === o.cargo.length && o.cargo[0] === n)
            ) {
              const e = o.map.sling.post,
                n = o.map.sling.orbit;
              t.save(),
                t.setLineDash([3, 5]),
                D(t, e.x, e.y, n, n, null, "#edda9bc9", 1.2),
                t.restore(),
                W(t, "COLLAR RING", e.x, e.y - n - 8, {
                  align: "center",
                  font: "bold 9px ui-monospace,monospace",
                  stroke: "#26463b",
                  width: 3,
                  fill: "#e7daa3",
                });
            }
            W(t, "SECOND CAST", n.x, n.y + 27, {
              align: "center",
              font: "bold 10px ui-monospace,monospace",
              stroke: "#26463b",
              width: 3,
              fill: "#e7daa3",
            });
          }
        })(b, t),
      "run" === t.phase && t.t > 7 && 0 === t.cargo.length)
    ) {
      const e = t.floats
        .filter((e) => !t.passKinds?.includes(e.kind))
        .reduce(
          (e, o) => (!e || Math.hypot(t.b.x - o.x, t.b.y - o.y) < Math.hypot(t.b.x - e.x, t.b.y - e.y) ? o : e),
          null,
        );
      e && D(b, e.x, e.y, 19, 16, null, "#f5d48d", 1.7);
    }
    if (pe && "chart" === pe.mode && "run" === t.phase) {
      const e = pe.x + c,
        o = pe.y + h;
      Math.hypot(e - t.b.x, o - t.b.y) > 36 &&
        (D(b, e, o, 7, 7, null, "#fae6b286", 1.7),
        A(
          b,
          [
            [e - 11, o],
            [e - 6, o],
          ],
          "#fae6b286",
          1,
        ),
        A(
          b,
          [
            [e + 6, o],
            [e + 11, o],
          ],
          "#fae6b286",
          1,
        ));
    }
    if (
      (owSharks(b, k.matches ? 0 : performance.now() / 1e3, t),
      owSky(b, k.matches ? 0 : performance.now() / 1e3, t),
      b.restore(),
      (l < x - 2 || d < w - 2) && "run" === t.phase)
    ) {
      const o = e.dockCall(t);
      !(function (t, o, n) {
        const a = "gale" === o.map.id,
          { w: r, h: i, rocks: s, docks: f } = o.map,
          u = Math.min(a ? 92 : 116, l * (a ? 0.23 : 0.3)),
          p = a ? 0.75 * u : ((u - 10) * i) / r + 10,
          g = l - u - 8,
          m = Math.min(0.27 * d, 94),
          k = (u - 10) / r,
          b = (p - 10) / i;
        (t.fillStyle = "#103937"),
          t.fillRect(g, m, u, p),
          (t.strokeStyle = "#92aa8d"),
          (t.lineWidth = 1.5),
          t.strokeRect(g, m, u, p);
        const x = (e) => g + 5 + e * k,
          w = (e) => m + 5 + e * b;
        if (o.map.id === "maze" || o.map.id === "gaslight") {
          // The light on water reaches 145 chart units. The instrument gives a little
          // warning beyond it, not a full survey or a record of previously seen water.
          const bx = x(o.b.x),
            by = w(o.b.y),
            outer = 252 * k;
          t.save();
          t.beginPath();
          t.rect(g + 1, m + 1, u - 2, p - 2);
          t.clip();
          t.fillStyle = "#0c2529";
          t.fillRect(g, m, u, p);
          const water = t.createRadialGradient(bx, by, 0, bx, by, outer);
          water.addColorStop(0, "rgba(61,117,113,.58)");
          water.addColorStop(0.72, "rgba(61,117,113,.39)");
          water.addColorStop(1, "rgba(61,117,113,0)");
          t.fillStyle = water;
          t.fillRect(bx - outer, by - outer, 2 * outer, 2 * outer);
          const shore = t.createRadialGradient(bx, by, 0, bx, by, outer);
          shore.addColorStop(0, "rgba(143,173,155,1)");
          shore.addColorStop(0.72, "rgba(143,173,155,1)");
          shore.addColorStop(0.88, "rgba(143,173,155,.42)");
          shore.addColorStop(1, "rgba(143,173,155,0)");
          for (const [rx, ry, rr] of s) {
            if (Math.hypot(rx - o.b.x, ry - o.b.y) - rr >= 252) continue;
            D(t, x(rx), w(ry), rr * k, rr * b, shore);
          }
          // Home remains visible outside the sounding circle, unlike terrain and freight.
          for (const dock of f) {
            const dx = x(dock.x),
              dy = w(dock.y),
              ready = o.cargo.length > 0 && n.target === dock;
            D(t, dx, dy, dock.r * k, dock.r * b, null, ready ? "#fff7d2" : "#f2d598", ready ? 2.25 : 1.5);
            W(t, "HOME", dx, Math.max(m + 10, dy - 10), {
              align: "center",
              font: "900 9px ui-monospace,monospace",
              stroke: "#0c2529",
              width: 3,
            });
          }
          D(t, bx, by, 3.8, 3.8, y, "#ffe3a4");
          t.restore();
          return;
        }
        if (o.map.pan) {
          const n = o.map.pan,
            a = e.panSounding(o);
          D(
            t,
            x(n.x),
            w(n.y),
            n.rx * k,
            n.ry * b,
            a.high ? "#648f872d" : "#b4a66c70",
            a.high ? "#a7c3b4" : "#e2c886",
            1.1,
          );
        }
        if (o.map.sling) {
          const { post: e, gate: n, colour: a } = o.map.sling;
          D(t, x(e.x), w(e.y), 3, 3, null, a, 1.3), D(t, x(n.x), w(n.y), 2.7, 2.7, a);
        }
        for (const [e, o, n] of s) D(t, x(e), w(o), n * k, n * b, "#6f826c");
        for (const r of f) {
          const i = x(r.x),
            s = w(r.y),
            l = !a && o.cargo.length > 0 && n.target === r;
          if ((D(t, i, s, r.r * k, r.r * b, null, l ? "#fff7d2" : "#f2d598", l ? 2.25 : 1.5), !a)) {
            const n = "ferry" === r.id && o.cargo.some((e) => "drum" === e.kind);
            W(
              t,
              o.map.expedition ? "HOME" : n ? "W +$" + e.FERRY_FUEL : "west" === r.side ? "W" : "E",
              n ? i - 3 : i,
              s + ("west" === r.side ? -10 : 10),
              {
                align: n ? "left" : "center",
                font: "900 9px ui-monospace,monospace",
                stroke: "#103937",
                width: 3,
              },
            );
          }
        }
        if (o.map.expedition) {
          const n = (o.skillEffects?.boombrake || o.skillEffects?.highline) && e.salvageMachinery(o);
          if (n?.wheels)
            for (const e of n.wheels) {
              if (!o.floats.some((t) => t.id === e.id && t.eddy) || (o.boomBrakeUsed && !o.boomBrake)) continue;
              const n = x(e.x),
                a = w(e.y);
              (t.strokeStyle = "#e9bd87"), (t.lineWidth = 1.15), t.strokeRect(n - 2.8, a - 2.2, 5.6, 4.4);
            }
          if (n?.pads) {
            const [e, a] = n.pads;
            A(
              t,
              [
                [x(e.x), w(e.y)],
                [x(a.x), w(a.y)],
              ],
              "#d2ac72",
              0.95,
            );
            for (const e of n.pads) D(t, x(e.x), w(e.y), 2.7, 2.7, "#375559", "#ead0a0", 1);
            const r = n.lift?.c || o.floats.find((e) => e.id === n.arrival?.id);
            if (r) {
              const e = x(r.x),
                o = w(r.y);
              (t.strokeStyle = "#f7d59b"), (t.lineWidth = 1.35), t.strokeRect(e - 3.5, o - 3.5, 7, 7);
            }
          }
          const a = e.ferryChart(o);
          a &&
            A(
              t,
              [
                [x(a.x), w(a.y)],
                [x(a.ex), w(a.ey)],
              ],
              "#e1c992",
              1,
            );
          const r = e.packetPose(o, !0);
          if (r) {
            const e = x(r.x),
              o = w(r.y);
            A(
              t,
              [
                [e - 2, o + 1],
                [e + 2, o + 1],
                [e + 3, o - 1],
                [e - 2, o - 1],
              ],
              r.off ? "#c8c6a2" : "#ffe6a7",
              1.4,
            );
          }
          const i = e.soundingMarks(o);
          if (i && !o.soundingFiled && !o.soundingReceipt) {
            const e = i[o.soundingRun ? o.soundingRun.n + 1 : 0],
              n = x(e[0]),
              a = w(e[1]);
            A(
              t,
              [
                [n - 2.5, a + 2.5],
                [n - 2.5, a - 4],
                [n + 2, a - 3],
                [n - 2.5, a - 1],
              ],
              "#f8d7a0",
              1.3,
            );
          }
          for (const e of o.outboundPins || []) D(t, x(e.x), w(e.y), 1.6, 1.6, null, "#e4a88b", 1);
          if ("gaslight" !== o.map.id)
            for (const e of o.floats) {
              const o = x(e.x),
                n = w(e.y);
              e.staged
                ? ((t.strokeStyle = "#ffdeac"), (t.lineWidth = 1.6), t.strokeRect(o - 3.2, n - 3.2, 6.4, 6.4))
                : e.v >= 100
                  ? P(
                      t,
                      [
                        [o, n - 2.7],
                        [o + 2.7, n],
                        [o, n + 2.7],
                        [o - 2.7, n],
                      ],
                      "#f2cd74",
                    )
                  : D(t, o, n, 1.35, 1.35, "#a3b9a6");
            }
        }
        if (o.mooredTow) {
          const e = o.mooredTow,
            n = x(e.buoy.x),
            a = w(e.buoy.y);
          (t.strokeStyle = "#f7d69a"), (t.lineWidth = 1.45), t.strokeRect(n - 3.3, a - 3.3, 6.6, 6.6);
        }
        for (const e of o.floats)
          if (o.map.id !== "maze" && !o.map.expedition && "bell" === e.kind) {
            const o = x(e.x),
              n = w(e.y);
            P(
              t,
              [
                [o, n - 3],
                [o + 3, n],
                [o, n + 3],
                [o - 3, n],
              ],
              "#edbd61",
              "#403826",
              1,
            );
          }
        (t.strokeStyle = "#e9e0a64d"),
          t.strokeRect(x(c), w(h), l * k, d * b),
          D(t, x(o.b.x), w(o.b.y), 3.8, 3.8, y, "#ffe3a4");
      })(b, t, o),
        (function (e, t, o) {
          if (o.ready || (!t.cargo.length && !t.tickets?.length) || firstWatch?.collecting) return;
          const n = o.target;
          if (!n) return;
          const a = n.x - c,
            r = n.y - h;
          if (Math.hypot(a - Math.max(0, Math.min(l, a)), r - Math.max(0, Math.min(d, r))) <= n.r) return;
          const i = t.b.x - c,
            s = t.b.y - h,
            f = n.x - t.b.x,
            u = n.y - t.b.y,
            p = Math.hypot(f, u);
          if (p < 1) return;
          const y = f / p,
            g = u / p,
            m = -g,
            k = y,
            b = i + 53 * y,
            x = s + 53 * g;
          e.save(),
            (e.lineJoin = "round"),
            P(
              e,
              [
                [b + 11 * y, x + 11 * g],
                [b - 6 * y + 6 * m, x - 6 * g + 6 * k],
                [b - 2 * y, x - 2 * g],
                [b - 6 * y - 6 * m, x - 6 * g - 6 * k],
              ],
              "#f7e2a8",
              "#163a37",
              2,
            ),
            W(e, "QUAY", b, x + 14, {
              font: "800 9px ui-monospace,monospace",
              align: "center",
              fill: "#ffedc3",
              stroke: "#163a37",
              width: 3,
            }),
            e.restore();
        })(b, t, o);
    }
  }
  const ce = new Map(),
    he = () => {
      const t = L.port;
      ce.has(t) || ce.set(t, Math.floor(4294967296 * Math.random()));
      const o = e.newRun(L.equipped, t, ce.get(t));
      return e.applySkills ? e.applySkills(o, L) : o;
    };
  let fe = he(),
    ue = new Set(),
    pe = null,
    ye = !1,
    ge = 0,
    me = !1,
    ke = !1,
    be = null;
  function xe() {
    (s = fe.map),
      U(),
      f(),
      (c = Math.max(0, Math.min(s.w - l, fe.b.x - 0.5 * l))),
      (h = Math.max(0, Math.min(s.h - d, fe.b.y - 0.53 * d)));
  }
  let we = performance.now(),
    Se = 0,
    Ce = 0,
    ve = 0;
  const Me = o("settingsDialog"),
    Le = o("settings"),
    Te = o("shedDialog"),
    Ee = o("shed"),
    Be = Te.querySelectorAll("[data-kit]"),
    Re = o("harbourSelect"),
    Pe = o("slingCast"),
    Ae = o("logDialog"),
    De = o("routeLog"),
    Oe = o("watchDialog"),
    Ne = { crate: "Crates", sack: "Sacks", drum: "Drums", bell: "Bells", motor: "Motors" };
  function We() {
    const n = !!(
        fe.lugUp ||
        fe.stropOn ||
        void 0 !== fe.stropArmed ||
        fe.sweepRun ||
        fe.soundingRun ||
        fe.turnRun ||
        fe.packetOrder ||
        fe.ferryRun ||
        fe.guyFast ||
        fe.flights?.some((e) => e.check)
      ),
      a = !n && e.sortingStatus(fe),
      r = !n && e.kedgeOrder(fe),
      i = !n && e.benchOrder(fe),
      s = o("yardOrders"),
      l = !n && e.warrantStatus(fe),
      d = !n && e.sternGuide(fe);
    (o("startAstern").hidden = !d),
      d && (o("startAstern").textContent = "Dead slow astern · " + d.range + " units");
    const c = !n && e.quarterGuide(fe),
      h = o("shiftQuarter");
    (h.hidden = !c),
      c &&
        ((h.disabled = !c.ready),
        (h.textContent = c.ready
          ? "Walk load to " + (c.side < 0 ? "port" : "starboard") + " · " + c.seconds + "s"
          : "Need clear water around the stern"),
        (h.title = "Helm stays still while the load crosses."));
    const f = !n && e.blockGuide(fe),
      u = !n && e.pawlGuide(fe);
    (o("runBlock").hidden = !f),
      f && (o("runBlock").textContent = f.on ? "Slip the running line" : "Lead tow through this buoy"),
      (o("changePawl").hidden = !u),
      u && (o("changePawl").textContent = "Reverse the spring swing · " + u.seconds + "s");
    const p = !n && e.cradleGuide(fe),
      y = o("startCradle");
    (y.hidden = !p),
      p &&
        ((y.disabled = !p.ready),
        (y.textContent = p.ready ? "Hoist $" + p.value + " " + p.kind + " · " + p.seconds + "s" : p.detail),
        (y.title = "Sail back to unload; weight and slots stay the same."));
    const g = !n && e.drumGuide(fe),
      m = o("setDrumline");
    (m.hidden = !g),
      g &&
        ((m.disabled = !g.ready),
        (m.textContent = g.ready
          ? (g.long ? "Wind the long rope in" : "Pay out " + g.reach + " extra units") + " · " + g.seconds + "s"
          : g.detail),
        (m.title = g.detail));
    const k = e.rollerGuide(fe),
      b = e.quantGuide(fe);
    (o("rollerNote").hidden = !k),
      (o("rollerPort").hidden = o("rollerStarboard").hidden = "offer" !== k?.mode),
      (o("rollerOff").hidden = !k || "offer" === k.mode),
      k &&
        (o("rollerNote").textContent =
          "offer" === k.mode
            ? "Choose the side that will brush the rock. Approach nearly parallel. A square hit still dents the hull."
            : "armed" === k.mode
              ? "Close on that side at a shallow angle before the rollers fold. Brake stows."
              : "Riding the stone. Brake to leave now, or release at the end of the arc."),
      (o("quantNote").hidden = !b),
      (o("quantPole").hidden = "offer" !== b?.mode),
      (o("quantOff").hidden = "work" !== b?.mode),
      b &&
        (o("quantNote").textContent =
          "offer" === b.mode
            ? "Set the bow toward deep water first. Center the helm, then push toward each painted arrow as the white tick reaches brass. Each stroke pushes the tug forward."
            : "Center the helm between strokes. Push toward the arrow on brass. Brake stows the poles.");
    const x = e.scullGuide(fe),
      w = e.sluiceGuide(fe),
      S = o("beamScull"),
      C = o("sluiceKey");
    (S.hidden = o("scullNote").hidden = !x),
      (C.hidden = !w || "open" === w.mode || "closing" === w.mode),
      (o("sluiceNote").hidden = !w),
      x &&
        ((S.textContent = "work" === x.mode ? "Stow beam scull" : "Deploy beam scull"),
        (o("scullNote").textContent =
          "work" === x.mode
            ? "Aim across your bow toward a painted arrow. " +
              Math.ceil(x.left) +
              " units of stroke left. Brake stows the oar."
            : "Move sideways up to " +
              x.reach +
              " units without turning the bow. Freight still swings; your hooks stay shut.")),
      w &&
        ((C.disabled = "crank" !== w.mode && !w.ready),
        (C.textContent = "crank" === w.mode ? "Let go of sluice wheel" : "Wind " + w.gate.name + " wheel"),
        (o("sluiceNote").textContent = w.detail));
    const v = e.lugGuide(fe),
      M = e.stropGuide(fe),
      L = o("lugSail"),
      T = o("rockStrop");
    if (((L.hidden = o("lugNote").hidden = !v), (T.hidden = o("stropNote").hidden = !M), v)) {
      L.textContent = v.up ? "Lower the lug sail" : "Raise the lug sail";
      const e = ["E", "SE", "S", "SW", "W", "NW", "N", "NE"][(Math.round(v.down / (Math.PI / 4)) + 8) % 8];
      o("lugNote").textContent =
        "Wind blows " +
        e +
        ". " +
        (v.up
          ? v.word + ". Brake drops the sail."
          : "Sail across it for speed. Sail diagonally to climb upwind; point straight into it and the sail flaps. The motor stays off until you lower it.");
    }
    M &&
      ((T.textContent =
        "offer" === M.mode ? "Rig rock strop" : "armed" === M.mode ? "Stow rock strop" : "Release rock strop"),
      (o("stropNote").textContent =
        "working" === M.mode
          ? "Tug held. Release the helm, then steer left or right to walk the cargo around the rock. " +
            M.left.toFixed(1) +
            "s left; Brake releases."
          : "armed" === M.mode
            ? "The next snag on this piece makes the line fast. Other pickups are off until you stow it."
            : "Protect this one piece before a tight corner. When it sticks, choose which way around the rock. One catch this trip; other pickups close while armed."));
    const E = e.ferryGuide(fe),
      B = e.guyGuide(fe),
      R = o("ferryWire"),
      P = o("checkGuy"),
      A = o("ferryNote"),
      D = o("guyNote");
    (R.hidden = A.hidden = !E),
      E &&
        ((A.textContent = E.detail),
        (R.disabled = "on" !== E.mode && !E.ready),
        (R.textContent =
          "on" === E.mode ? "Slip ferry wire" : E.ready ? "Clip onto ferry wire" : "Stop by the ferry post")),
      (P.hidden = D.hidden = !B),
      B &&
        ((D.textContent = B.detail),
        (P.disabled = !B.ready),
        (P.textContent =
          "flight" === B.mode
            ? "Slip check guy"
            : "fast" === B.mode
              ? "Unbelay the tug"
              : B.ready
                ? "Belay check guy to your tug"
                : "Park beside the post"));
    const O = e.springTurnGuide(fe),
      N = e.packetGuide(fe),
      W = o("springTurn"),
      G = o("pilotLaunch"),
      I = o("pilotNote"),
      H = o("turnNote"),
      $ = matchMedia("(pointer: coarse)").matches ? "" : " Press L to ring from the helm.";
    (W.hidden = H.hidden = !O),
      O &&
        ((W.disabled = "near" === O.mode && !O.ready),
        (W.textContent =
          "turn" === O.mode
            ? "Slip spring · leave on this heading"
            : O.ready
              ? "Catch the turning buoy"
              : "Breast spring · line not ready"),
        (H.textContent =
          "turn" === O.mode ? O.deg + "° of line left. Slip now to choose your exit." : O.detail)),
      (G.hidden = !N || "aboard" === N.mode),
      (I.hidden = !N),
      N &&
        ((G.disabled = "near" === N.mode && !N.ready),
        (G.textContent =
          "call" === N.mode
            ? "Call the pilot launch"
            : "meet" === N.mode
              ? "Ring off half-ahead"
              : "near" === N.mode
                ? "Ring half-ahead · work the ladder"
                : "Pilot aboard"),
        (I.textContent =
          "call" === N.mode
            ? "Red-roofed launch. Take a paying tow alongside its striped right side; bring the pilot home for $68."
            : "aboard" === N.mode
              ? "Pilot aboard. $68 on your next unload if you avoid a hull hit. Keep the deck clear."
              : "meet" === N.mode
                ? (N.detail || "Hold this position for the transfer.") +
                  " Release to match speed. Steer to close; Brake to fall back."
                : N.detail),
        "aboard" !== N.mode && (I.textContent += $));
    const F = e.sweepGuide(fe),
      q = e.soundingGuide(fe),
      K = o("tailOar"),
      U = o("leadBook"),
      Y = o("leadNote");
    if (
      ((K.hidden = !F),
      F &&
        ((K.textContent = F.active ? "Take back the tug’s helm" : "Steer the tail · tug holds course"),
        (K.title =
          "Left/right sweep the tail to port/starboard. No pickups at the oar. Brake takes the helm back.")),
      (U.hidden = !q || "receipt" === q.mode),
      (Y.hidden = !q),
      q)
    ) {
      const e = fe.cargo.find((e) => e.id === q.id),
        t = e ? "$" + e.v + " " + e.kind : "tagged piece";
      "receipt" === q.mode &&
        (Y.textContent = "Survey slip: $" + q.fee + " when the " + t + " unloads at home."),
        "work" === q.mode &&
          ((U.disabled = !1),
          (U.textContent = q.n
            ? "Seal " + q.n + " " + (1 === q.n ? "reading" : "readings") + " · $" + q.fee + " at home"
            : "Haul in the lead · abandon this survey"),
          (Y.textContent = q.n
            ? "Seal now, or keep sounding for a larger fee. Leave the lane before sealing and the whole book is void."
            : "Steer between the pencil lines. Stop on the numbered cross for one beat.")),
        "offer" === q.mode &&
          ((U.disabled = !q.ready),
          (U.textContent = q.late
            ? "Tide too short to start"
            : q.ready
              ? "Lower lead · start sounding"
              : "Stop at the lead flag"),
          (Y.textContent =
            "Sound the chalk lane at half ahead. Bring the " + t + " home with the sealed slip to collect."));
    }
    const j = e.keeperStatus(fe),
      V = o("setKeeper");
    (V.hidden = !j),
      j &&
        ((V.disabled = !j.ready),
        (V.textContent = j.closed
          ? "Open automatic hooks"
          : j.ready
            ? "Set hand hooks for this trip"
            : "Stop before setting hand hooks"),
        (V.title = "Hand hooks take only the piece you choose. Grapnel stays off."));
    const Z = e.tongsGuide(fe),
      J = o("startTongs");
    (J.hidden = !Z),
      Z &&
        ((J.disabled = !Z.ready),
        (J.textContent = Z.ready ? "Strip bell frame · −$" + Z.fee + " · 2s" : Z.detail),
        (J.title = Z.detail));
    const z = e.shuntGuide(fe),
      Q = o("startShunt");
    (Q.hidden = !z),
      z &&
        ((Q.disabled = !z.ready),
        (Q.textContent = z.ready ? "Move the " + z.head + " to the tail · " + z.seconds + "s" : z.detail),
        (Q.title = z.detail));
    const X = e.collarGuide(fe),
      _ = o("startCollar");
    (_.hidden = !X),
      X &&
        ((_.disabled = !X.ready),
        (_.textContent = X.ready
          ? "Fit " + X.kind + " collar · " + X.seconds + "s · $" + X.value + " if landed"
          : X.detail),
        (_.title = X.detail));
    const ee = e.crossbeamGuide(fe),
      te = o("startCrossbeam");
    (te.hidden = !ee),
      ee &&
        ((te.disabled = !ee.ready),
        (te.textContent = ee.ready
          ? (ee.stowing ? "Put pieces back in line" : "Fit crossbeam") + " · " + ee.seconds + "s"
          : ee.detail),
        (te.title = ee.detail));
    const oe = e.handoffGuide(fe),
      ne = o("startHandoff");
    (ne.hidden = !oe),
      oe &&
        ((ne.disabled = !oe.ready),
        (ne.textContent = oe.ready
          ? ("park" === oe.mode
              ? "Moor all " + oe.count + " pieces"
              : "Rehook end " + (oe.end ? "B · reverse" : "A") + " · " + oe.count + " pieces") +
            " · " +
            oe.seconds +
            "s"
          : oe.detail),
        (ne.title = oe.detail));
    const ae = e.pushForkGuide(fe),
      re = o("startPushFork");
    (re.hidden = !ae),
      ae &&
        ((re.disabled = !ae.ready),
        (re.textContent = ae.ready
          ? (ae.stowing ? "Stow pusher fork" : "Fit pusher fork on " + ae.kind) + " · " + ae.seconds + "s"
          : ae.detail),
        (re.title = ae.detail));
    const ie = e.cutawayGuide(fe);
    o("cutAwayOptions").hidden = !ie;
    for (let e = 1; e <= 3; e++) {
      const t = ie?.choices.find((t) => t.n === e),
        n = o("cutAway" + e);
      (n.hidden = !t),
        t &&
          ((n.textContent =
            "Slip " +
            (1 === e ? "last piece" : "last " + e + " pieces") +
            " · $" +
            t.total +
            " off tow, $" +
            t.damage +
            " damage"),
          (n.title = t.kinds.join(", ") + " lose $" + t.damage + " before recovery."));
    }
    const se = e.liftGuide(fe),
      le = e.skimGuide(fe);
    (o("liftDeck").hidden = !se),
      (o("netDeck").hidden = !le),
      se &&
        ((o("liftBag").disabled = !se.ready),
        (o("liftBag").textContent = se.ready
          ? se.active
            ? "Deflate lift bag"
            : "Fit lift bag · 2.2s"
          : se.active
            ? "Stop to deflate the bag"
            : "Stop to fit the bag"),
        (o("liftDeckNote").textContent = se.active
          ? se.entered
            ? Math.ceil(se.left) + "s air left. Clear the pan with the entire line."
            : "Air starts on the drying pan. The wide bag still snags rock."
          : "Raise the " + se.kind + " for " + se.air + "s of pan travel. " + se.detail)),
      le &&
        ((o("skimPort").hidden = le.active),
        (o("skimStarboard").hidden = le.active),
        (o("skimOff").hidden = !le.active),
        (o("skimPort").disabled = !le.ready || !le.port),
        (o("skimStarboard").disabled = !le.ready || !le.starboard),
        (o("netDeckNote").textContent = le.active
          ? le.count + "/2 caught. " + Math.ceil(le.left) + "s of net time. It can foul on rock."
          : (le.ready ? "Choose a side. " : "Stop to choose a side. ") +
            "Left of the bow is port. The other hooks stay closed."));
    const de = e.boomBrakeGuide(fe),
      ce = e.highlineGuide(fe);
    (o("salvage11Deck").hidden = !(de || ce)),
      (o("boomBrakeNote").hidden = !de),
      (o("boomBrake").hidden = !de || "working" === de.mode),
      de &&
        ((o("boomBrake").disabled = !de.ready),
        (o("boomBrake").textContent =
          "rig" === de.mode
            ? "Let the brake line go"
            : de.ready
              ? "Throw boom brake · " + de.seconds + "s"
              : "Throw boom brake"),
        (o("boomBrakeNote").textContent =
          "working" === de.mode
            ? "Timber slowed for " + Math.ceil(de.left) + "s. Sail to it and hook normally."
            : "rig" === de.mode
              ? "Fastening the rope. Steer or Brake to let go."
              : de.name + ". " + de.detail)),
      (o("highlineNote").hidden = !ce),
      (o("highlineDerrick").hidden = !ce || "carry" === ce.mode || "landed" === ce.mode),
      ce &&
        ((o("highlineDerrick").disabled = !ce.ready),
        (o("highlineDerrick").textContent =
          "rig" === ce.mode
            ? "Let the highline go"
            : ce.ready
              ? "Send $" + ce.v + " " + ce.kind + " · " + ce.seconds + "s on wire"
              : "Send the tail by highline"),
        (o("highlineNote").textContent =
          "carry" === ce.mode
            ? (ce.left > 0 ? Math.ceil(ce.left) + "s to " : "Clear the receiving ring at ") +
              ce.to +
              ". Use the regular gap."
            : "landed" === ce.mode
              ? "Your " +
                ce.kind +
                " waits at " +
                ce.to +
                ", unpaid." +
                (ce.tailFar ? " Bring your remaining line clear of the rocks first." : "")
              : "rig" === ce.mode
                ? "Making the tail fast. Steer or Brake to cancel."
                : ce.from + ". " + ce.detail));
    const he = e.drogueGuide(fe);
    if (((o("drogueDeck").hidden = !he), (o("stormDrogueNote").hidden = o("stormDrogue").hidden = !he), he)) {
      const e = o("stormDrogue");
      (e.disabled = !he.ready),
        (e.textContent = "offer" === he.mode ? "Set storm drogue · " + he.seconds + "s" : "Recover the drogue"),
        (o("stormDrogueNote").textContent =
          "rig" === he.mode
            ? "Stay stopped while the cone opens."
            : "set" === he.mode
              ? (he.taut
                  ? "Line taut. Brake to recover before it parts."
                  : "Tail under drag. Brake when the line has room.") +
                " " +
                Math.ceil(he.left) +
                "s left."
              : he.detail);
    }
    if (
      ((s.hidden = !(
        he ||
        k ||
        b ||
        de ||
        ce ||
        x ||
        w ||
        se ||
        le ||
        ae ||
        ie ||
        a ||
        r ||
        i ||
        l ||
        d ||
        c ||
        p ||
        g ||
        f ||
        u ||
        j ||
        Z ||
        F ||
        q ||
        O ||
        N ||
        z ||
        X ||
        ee ||
        oe ||
        E ||
        B ||
        v ||
        M
      )),
      s.hidden)
    )
      return void (s.open = !1);
    if (((o("yardWarrant").hidden = !l), l)) {
      o("warrantPicks").hidden = !l.editable;
      const e = (e) => Math.floor(e / 60) + ":" + String(e % 60).padStart(2, "0");
      if (
        ((o("warrantTerms").textContent = l.editable
          ? "Bring each marked piece back alone, in order, with all hull points. Finish before the tide timer reaches the number on the slip."
          : l.paid
            ? "Warrant paid. Any other freight still sells."
            : l.failed
              ? "Warrant void. Freight still sells at its normal value."
              : l.name +
                " warrant " +
                (l.step + 1) +
                "/2: " +
                l.cargo[l.step].kind +
                " $" +
                l.cargo[l.step].v +
                " alone. Unload before " +
                e((fe.map.round || t) - l.due) +
                " remains."),
        l.editable)
      )
        for (const [n, a] of ["warrantShort", "warrantDeep"].entries()) {
          const r = l.terms[n],
            i = r.cargo.map((e) => e.kind + " $" + e.v);
          o(a).textContent =
            r.name +
            " +$" +
            r.fee +
            " · " +
            i.join(" → ") +
            " · by " +
            e((fe.map.round || t) - r.due) +
            " left";
        }
    }
    if (((o("yardSorting").hidden = !a), a)) {
      o("yardCount").textContent = a.editable
        ? "Pass up to " +
          a.limit +
          " freight " +
          (1 === a.limit ? "type" : "types") +
          " this leg. All other freight hooks normally."
        : "Your hooks are set for this leg. Return to your home quay empty to change them.";
      for (const e of o("yardKinds").children) {
        const t = e.dataset.kind,
          o = a.passed.includes(t);
        e.setAttribute("aria-pressed", String(o)),
          (e.disabled = !a.editable || (!o && a.passed.length >= a.limit)),
          (e.textContent = (o ? "Pass: " : "Hook: ") + Ne[t]);
      }
    }
    const ue = o("startWarp");
    (ue.hidden = !r),
      r &&
        ((ue.disabled = !r.ready),
        (ue.textContent = r.ready ? "Warp to buoy · " + Math.round(r.d) + " units" : "Stop to warp to buoy"),
        (ue.title = "Keeps your bow heading. Steer or brake to cast loose."));
    const pe = o("startBench");
    (pe.hidden = !i),
      i &&
        ((pe.disabled = !i.ready),
        (pe.textContent =
          (i.ready ? "Break up $" + i.donorValue + " crate" : "Stop with a clear line") +
          " · " +
          (i.net > 0 ? "gain $" + i.net : i.net < 0 ? "lose $" + -i.net : "no change") +
          " on bill"),
        (pe.title =
          "2.5 seconds at the buoy. Restores $" +
          i.restored +
          " to the remaining freight; never repairs the hull.")),
      (o("yardBenchNote").hidden = !i),
      i &&
        (o("yardBenchNote").textContent =
          "Cooper’s bench: 2.5s to mend $" +
          i.restored +
          " of dents. The crate is used up, and the hull stays as it is.");
  }
  const timedExitValue = (run) => run.cargo.reduce((sum, piece) => sum + piece.v, 0);
  let Ge = 0;
  function Ie(t, n = !0) {
    if (
      ((o("watchMain").hidden = t),
      (o("watchExitPanel").hidden = !t),
      Oe.setAttribute("aria-labelledby", t ? "watchExitTitle" : "watchTitle"),
      Oe.setAttribute("aria-describedby", t ? "watchExitCopy" : "watchCopy"),
      t)
    ) {
      if (fe.map.expedition) {
        const cash = timedExitValue(fe),
          dockPay = Math.max(0, e.bankQuote(fe).total - cash);
        o("watchExitTitle").textContent = "End this shift?";
        o("confirmExitWatch").textContent = cash ? "Cash out $" + cash + " and leave" : "End shift";
        o("watchExitCopy").textContent =
          (cash ? "Add $" + cash + " for the cargo on your tow. " : "No cargo left to cash out. ") +
          "Keep $" +
          fe.deposited +
          " already unloaded. " +
          (dockPay ? "The extra $" + dockPay + " requires a dock unload. " : "") +
          "This ends the shift.";
      } else {
        const aboard = e.bankQuote(fe).total;
        o("watchExitTitle").textContent = "End this voyage?";
        o("confirmExitWatch").textContent = "End voyage";
        o("watchExitCopy").textContent =
          (aboard ? "You lose $" + aboard + " aboard. " : "") +
          "Nothing from this run will count. Earlier runs are kept.";
      }
      n && o("keepWatch").focus({ preventScroll: !0 });
    } else n && o("askExitWatch").focus({ preventScroll: !0 });
  } // The engine snapshots skill effects on launch. A path chosen while paused
  // changes the saved loadout, not the physics of cargo already on the line.
  const watchPathChoice = o("watchPathChoice");
  for (const path of e.PATHS) watchPathChoice.add(new Option(path, path));
  function syncWatchPath() {
    watchPathChoice.value = L.skillPath || "";
    o("watchFittedPath").textContent = L.skillPath || "Shared Basics";
  }
  watchPathChoice.addEventListener("change", () => {
    if (Oe.open && fe.phase === "run" && towSave.canChange() && e.fitPath(L, watchPathChoice.value)) B();
    syncWatchPath();
  });
  function He() {
    "run" !== fe.phase ||
      Oe.open ||
      (syncWatchPath(),
      (Ge = performance.now() / 1e3),
      Pt(),
      (o("watchPort").textContent = fe.map.name.toUpperCase() + " · " + o("timer").textContent + " REMAINING"),
      Ie(!1, !1),
      (o("yardOrders").open = !1),
      (function () {
        We();
        const t = e.dockCall(fe),
          n = fe.cargo.length,
          a = fe.tickets || [],
          r = e.bankQuote(fe).total,
          i = Boolean(fe.map.expedition),
          s = { crate: "crate", sack: "sack", drum: "drum", bell: "bell", motor: "motor" },
          l = new Map();
        for (const e of fe.cargo) {
          const t = e.timber ? "timber bundle" : s[e.kind] || "freight";
          l.set(t, (l.get(t) || 0) + 1);
        }
        const d = [...l].map(([e, t]) => t + " " + e + (t > 1 && "freight" !== e ? "s" : "")),
          c = fe.cargo.find((e) => e.cradled);
        c && d.push(c.kind + " secured on deck"),
          a.length && d.push(a.length + " cast ticket" + (1 === a.length ? "" : "s")),
          fe.crossbeam && d.push("crossbeam set"),
          fe.pushFork && d.push("pusher fork forward · slow ahead"),
          fe.liftBag && d.push("lift bag · " + Math.ceil(fe.liftBag.left) + "s of pan travel"),
          fe.skimNet &&
            d.push(
              "net to " + (fe.skimNet.side < 0 ? "port" : "starboard") + " · " + fe.skimNet.count + "/2 caught",
            ),
          fe.mooredTow && d.push(fe.mooredTow.pieces.length + " moored, unpaid"),
          fe.highlineLift && d.push(fe.highlineLift.c.kind + " on wire, unpaid"),
          fe.highlineArrival && d.push("1 at far ring, unpaid"),
          (o("watchTow").textContent = d.length ? d.join(" · ") : "Nothing hooked"),
          (o("watchValue").textContent = i
            ? "$" +
              timedExitValue(fe) +
              " cargo" +
              (r > timedExitValue(fe) ? " · +$" + (r - timedExitValue(fe)) + " at dock" : "") +
              " · $" +
              fe.deposited +
              " unloaded"
            : "$" + r + " aboard"),
          (o("watchNext").textContent =
            n || a.length
              ? t.detail
              : fe.mooredTow
                ? fe.mooredTow.cleared
                  ? "Stop with either marked end behind you. Rehook A to keep the order or B to reverse it."
                  : "Sail clear of both ends, then return with an empty hook."
                : fe.map.sling
                  ? t.detail
                  : "Sail alongside freight to hook it. Steer the boat inside the dashed circle at " +
                    t.target.name +
                    "."),
          (o("watchRule").textContent = i
            ? "Unload before the tide turns to get paid. End the shift early to cash out the cargo still on your tow."
            : "Bank to finish this voyage and get paid. Leaving early forfeits this voyage.");
        const h = matchMedia("(pointer: coarse)").matches;
        o("watchHelm").textContent =
          (h
            ? "Drag the pad or hold the water to steer. Hold Brake to slow. Tap the dock button inside the circle."
            : "Steer with WASD or arrows. Hold Space to brake. Click the dock button or press E or Enter inside the circle.") +
          (fe.map.sling
            ? h
              ? " Tap Cast to release marked freight."
              : " Away from the dock, press E to cast marked freight."
            : "");
      })(),
      Oe.showModal(),
      o("resumeWatch").focus({ preventScroll: !0 }));
  }
  function $e() {
    Oe.open &&
      ((ge += Math.max(0, performance.now() / 1e3 - Ge)),
      Pt(),
      (o("yardOrders").open = !1),
      Oe.close(),
      n.focus({ preventScroll: !0 }));
  }
  for (const [t, n] of Object.entries(Ne)) {
    const a = document.createElement("button");
    (a.type = "button"),
      (a.dataset.kind = t),
      (a.textContent = n),
      a.addEventListener("click", () => {
        Oe.open && e.toggleSort(fe, t) && We();
      }),
      o("yardKinds").append(a);
  }
  for (const [t, n] of ["warrantShort", "warrantDeep"].entries())
    o(n).addEventListener("click", () => {
      Oe.open && e.signWarrant(fe, t) && ($e(), ct(), ht());
    });
  o("yardCall").addEventListener("click", () => {
    const e = o("yardCall").textContent;
    if ((He(), !Oe.open || o("yardOrders").hidden)) return;
    o("yardOrders").open = !0;
    const t = /^drogue/i.test(e)
        ? "stormDrogue"
        : /^boom brake/i.test(e)
          ? "boomBrake"
          : /^highline/i.test(e)
            ? "highlineDerrick"
            : /^roller/i.test(e)
              ? ["rollerOff", "rollerPort"].find((e) => !o(e).hidden)
              : /quant|plant pole/i.test(e)
                ? ["quantOff", "quantPole"].find((e) => !o(e).hidden)
                : /beam scull/i.test(e)
                  ? "beamScull"
                  : /sluice/i.test(e)
                    ? "sluiceKey"
                    : /lift bag/i.test(e)
                      ? "liftBag"
                      : /skim net|haul in net/i.test(e)
                        ? ["skimOff", "skimPort", "skimStarboard"].find((e) => !o(e).hidden && !o(e).disabled)
                        : /lug|wind|reach|luff/i.test(e)
                          ? "lugSail"
                          : /strop|free snag/i.test(e)
                            ? "rockStrop"
                            : /ferry|^slip wire/i.test(e)
                              ? "ferryWire"
                              : /check guy/i.test(e)
                                ? "checkGuy"
                                : /crossbeam/i.test(e)
                                  ? "startCrossbeam"
                                  : /whole line|moored line/i.test(e)
                                    ? "startHandoff"
                                    : /pusher fork/i.test(e)
                                      ? "startPushFork"
                                      : /^cutaway/i.test(e)
                                        ? [1, 2, 3].map((e) => "cutAway" + e).find((e) => !o(e).hidden)
                                        : null,
      n = t && o(t);
    !n ||
    n.hidden ||
    (/^cutAway/.test(t)
      ? o("cutAwayOptions").scrollIntoView({ block: "center", behavior: "instant" })
      : /^skim/.test(t)
        ? o("netDeck").scrollIntoView({ block: "center", behavior: "instant" })
        : n.scrollIntoView({ block: "nearest", behavior: "instant" }),
    n.disabled)
      ? o("yardSummary").focus({ preventScroll: !0 })
      : n.focus({ preventScroll: !0 });
  });
  let Fe = 0;
  window.addEventListener("resize", () => {
    if (!Oe.open || !o("yardOrders").open) return;
    const e = document.activeElement;
    e?.matches("#yardOrders button") &&
      !e.hidden &&
      (cancelAnimationFrame(Fe),
      (Fe = requestAnimationFrame(() => {
        Oe.open &&
          o("yardOrders").open &&
          document.activeElement === e &&
          !e.hidden &&
          e.scrollIntoView({ block: "nearest", behavior: "instant" });
      })));
  });
  for (const [t, n] of [
    ["stormDrogue", "stormDrogue"],
    ["boomBrake", "boomBrake"],
    ["highlineDerrick", "highlineDerrick"],
    ["rollerPort", "rollerPort"],
    ["rollerStarboard", "rollerStarboard"],
    ["rollerOff", "rollerOff"],
    ["quantPole", "quantPole"],
    ["quantOff", "quantOff"],
    ["beamScull", "beamScull"],
    ["sluiceKey", "sluiceKey"],
    ["lugSail", "lugSail"],
    ["rockStrop", "rockStrop"],
    ["ferryWire", "ferryWire"],
    ["checkGuy", "checkGuy"],
    ["springTurn", "breastSpring"],
    ["pilotLaunch", "pilotLadder"],
    ["tailOar", "tailOar"],
    ["leadBook", "leadBook"],
    ["runBlock", "block"],
    ["changePawl", "pawl"],
    ["startWarp", "warp"],
    ["startBench", "bench"],
    ["startAstern", "astern"],
    ["shiftQuarter", "quarters"],
    ["startCradle", "cradle"],
    ["setDrumline", "drumline"],
    ["setKeeper", "keeper"],
    ["startTongs", "tongs"],
    ["startShunt", "shunt"],
    ["startCollar", "collar"],
    ["startCrossbeam", "crossbeam"],
    ["startHandoff", "handoff"],
    ["startPushFork", "pushFork"],
    ["liftBag", "liftBag"],
    ["skimPort", "skimPort"],
    ["skimStarboard", "skimStarboard"],
    ["skimOff", "skimOff"],
    ["cutAway1", "cutAway1"],
    ["cutAway2", "cutAway2"],
    ["cutAway3", "cutAway3"],
  ])
    o(t).addEventListener("click", () => {
      Oe.open && e.requestYard(fe, n) && ($e(), ct(), ht());
    });
  o("pauseWatch").addEventListener("click", He),
    o("resumeWatch").addEventListener("click", $e),
    o("askExitWatch").addEventListener("click", () => Ie(!0)),
    o("keepWatch").addEventListener("click", () => Ie(!1)),
    o("confirmExitWatch").addEventListener("click", () => {
      if (!Oe.open || o("watchExitPanel").hidden || "run" !== fe.phase) return;
      if (null === E) return;
      const shift = Boolean(fe.map.expedition),
        cash = shift ? timedExitValue(fe) : 0;
      if (shift && !towSave.canChange()) return;
      if (shift) L.purse = Math.min(Number.MAX_SAFE_INTEGER, L.purse + cash);
      else {
        const { sound, skillPath } = L;
        L = JSON.parse(E);
        L.sound = sound;
        if (e.PATHS.includes(skillPath)) L.skillPath = skillPath;
      }
      const exitDiscovery = shift ? mapUnlockMessage(voyageDiscoveries(fe)) : "";
      E = null;
      B();
      St();
      if (shift)
        _e(
          [
            cash
              ? "Cashed out $" + cash + " from your tow. Purse: $" + L.purse + "."
              : "Shift ended. Purse: $" + L.purse + ".",
            exitDiscovery,
          ]
            .filter(Boolean)
            .join(" "),
          4,
        );
      Ie(!1, !1);
      Oe.close("harbour");
      o("launch").focus({ preventScroll: !0 });
    }),
    Oe.addEventListener("cancel", (e) => {
      e.preventDefault(), o("watchExitPanel").hidden ? $e() : Ie(!1);
    });
  let qe = null;
  const Ke = () => [Math.round(fe.b.x), Math.round(fe.b.y)];
  function Ue(e = !1) {
    if (!qe) return;
    const t = Ke(),
      o = qe.points,
      n = o.at(-1);
    (!n || ((e || fe.t - qe.sampled >= 0.3) && Math.hypot(t[0] - n[0], t[1] - n[1]) >= 1)) &&
      (o.push(t), (qe.sampled = fe.t));
  }
  function Ye(e, t, o = !1) {
    qe &&
      (Ue(!0),
      qe.legs.push({ points: qe.points, at: fe.t, amount: e, count: t, end: o }),
      (qe.points = [Ke()]),
      (qe.sampled = fe.t));
  }
  (De.onclick = function () {
    if (!qe || "over" !== fe.phase || !fe.map.expedition) return;
    const e = o("logMap"),
      t = o("logRows"),
      n = qe.legs,
      a = "wreck" === fe.reason ? "Hull lost" : "Tide turned",
      r = (e) => e.map((e) => e.join(",")).join(" "),
      i = (t, o) => {
        const n = document.createElementNS("http://www.w3.org/2000/svg", t);
        for (const [e, t] of Object.entries(o)) n.setAttribute(e, t);
        return e.append(n), n;
      };
    (o("logKicker").textContent = fe.map.name.toUpperCase() + " · SALVAGE SERVICE"),
      (o("logSummary").textContent =
        "$" +
        fe.deposited +
        " unloaded · $" +
        fe.forfeit +
        " left on the line" +
        (fe.highlineUnrecovered ? " · $" + fe.highlineUnrecovered + " left at the derrick" : ""));
    const s = fe.map.w,
      l = fe.map.h;
    e.setAttribute("viewBox", "0 0 " + s + " " + l);
    const d = (o = -1) => {
      e.replaceChildren();
      for (const [e, t, o] of fe.map.rocks)
        i("circle", { cx: e, cy: t, r: o, fill: "#506b61", stroke: "#749485", "stroke-width": 3 });
      const a = n.map((e, t) => [e, t]).sort((e, t) => Number(e[1] === o) - Number(t[1] === o));
      for (const [e, t] of a) {
        const n = o < 0 || o === t ? 1 : 0.13,
          a = e.end ? "#ffa16f" : "#f6e4ad";
        if (
          (i("polyline", {
            points: r(e.points),
            fill: "none",
            stroke: a,
            "stroke-width": o === t ? 12 : 8,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            opacity: n,
            ...(e.end ? { "stroke-dasharray": "15 15" } : {}),
          }),
          e.end)
        ) {
          const [t, o] = e.points.at(-1);
          i("path", {
            d: "M" + (t - 12) + " " + (o - 12) + "l24 24m0 -24l-24 24",
            stroke: a,
            "stroke-width": 7,
            opacity: n,
          });
        }
      }
      const s = fe.map.docks[0];
      i("rect", {
        x: s.x - 12,
        y: s.y - 12,
        width: 24,
        height: 24,
        fill: "#eef0c7",
        stroke: "#203d3a",
        "stroke-width": 5,
      }),
        t.querySelectorAll("button").forEach((e, t) => e.setAttribute("aria-pressed", String(o === t - 1))),
        e.setAttribute(
          "aria-label",
          (o < 0 ? "All trips" : n[o].end ? "Final trip" : "Unload " + (o + 1)) + " on " + fe.map.name,
        );
    };
    t.replaceChildren(),
      [
        "Whole shift",
        ...n.map(
          (e, t) =>
            ((e) => {
              const t = Math.floor(e + 1e-5);
              return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
            })(e.at) +
            " · " +
            (e.end ? a : "Unload " + (t + 1)) +
            " · " +
            (e.end
              ? e.amount
                ? "$" + e.amount + " unbanked"
                : "empty line"
              : e.count + " " + (1 === e.count ? "piece" : "pieces") + " / $" + e.amount),
        ),
      ].forEach((e, o) => {
        const n = document.createElement("button");
        (n.type = "button"), (n.textContent = e), (n.onclick = () => d(o - 1)), t.append(n);
      }),
      d(),
      Ae.showModal(),
      o("closeLog").focus({ preventScroll: !0 });
  }),
    (o("closeLog").onclick = () => Ae.close("close")),
    (o("logReplay").onclick = () => {
      Ae.close("replay"), ot();
    }),
    Ae.addEventListener("close", () => {
      "over" === fe.phase && De.focus({ preventScroll: !0 });
    });
  const je = { bells: "Bell Recovery", motors: "Motor Freight" },
    Ve = (e) => (e / 10).toFixed(1) + "s",
    Ze = "Bank 4+ pieces at Rail Quay without taking damage or losing cargo.";
  function Je() {
    if (fe.railTime)
      return (
        "Rail Express: " + Ve(fe.railTime) + (fe.railRecord ? " · Personal best" : " · Best: " + Ve(L.railBest))
      );
    if ("rail" === fe.berth?.id) {
      return (
        "Rail Express did not qualify. " +
        (fe.cashCount < 4
          ? "Bring at least four pieces."
          : fe.hull < 3
            ? "Finish with all three hull points."
            : "Keep every piece on the line.") +
        (L.railBest ? " Best: " + Ve(L.railBest) + "." : "")
      );
    }
    return (
      (L.railBest ? "Rail Express best: " + Ve(L.railBest) + "." : "Set your Rail Express best time.") +
      " " +
      Ze
    );
  }
  const ze = Object.fromEntries(
      ["sheetKicker", "sheetTitle", "sheetCopy", "launch", "status"].map((e) => [e, o(e).textContent]),
    ),
    Qe = [
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "Space",
      "Enter",
      "KeyR",
      "KeyE",
    ],
    Xe = () => {
      let e =
          (ue.has("ArrowRight") || ue.has("KeyD") ? 1 : 0) - (ue.has("ArrowLeft") || ue.has("KeyA") ? 1 : 0),
        t = (ue.has("ArrowDown") || ue.has("KeyS") ? 1 : 0) - (ue.has("ArrowUp") || ue.has("KeyW") ? 1 : 0);
      return (
        pe &&
          ("chart" === pe.mode
            ? ((e = (pe.x + c - fe.b.x) / 40), (t = (pe.y + h - fe.b.y) / 40))
            : ((e = pe.x), (t = pe.y))),
        { x: e, y: t, brake: ye || ue.has("Space") }
      );
    };
  function _e(e, t = 2.8, n = !1) {
    (me = n),
      (o("status").textContent = e),
      (o("chartNotice").textContent = e),
      (o("chartNotice").hidden = !1),
      (ge = ve + t);
  }
  function et(e) {
    const t = e.damage || 0,
      n =
        "skim" === e.source
          ? "Net caught on the bank."
          : "pushfork" === e.source
            ? "Bow load hit the bank."
            : "hip" === e.source
              ? "Lashed cargo hit the bank."
              : "tow" === e.source
                ? "Hull hit by your own tow."
                : "sluice" === e.source
                  ? "Hull hit the sluice wall or shutter."
                  : "Hull hit the bank.";
    (be = { s: fe, until: fe.t + 2.8, damage: t, source: e.source }),
      (o("impactStatus").textContent =
        n +
        " " +
        fe.hull +
        " hull point" +
        (1 !== fe.hull ? "s" : "") +
        " left." +
        (t ? " The tow lost $" + t + ". Earlier unloads are safe." : ""));
  }
  function tt(t) {
    return t
      .map((t) => e.MARKS.find((e) => e.id === t)?.name)
      .filter(Boolean)
      .join(" · ");
  }
  function ot() {
    if (!towSave.canChange()) return;
    bankLandingUntil ||
      "run" === fe.phase ||
      Me.open ||
      Te.open ||
      ((E = JSON.stringify(L)),
      (document.body.dataset.voyage = "active"),
      (fe = he()),
      ce.delete(L.port),
      (s = fe.map),
      e.start(fe),
      firstWatch?.begin(fe, L, w),
      (De.hidden = !0),
      (qe = fe.map.expedition ? { legs: [], points: [Ke()], sampled: 0 } : null),
      (ke = !1),
      (pe = null),
      (ye = !1),
      (Se = 0),
      ue.clear(),
      vt(),
      (o("sheet").hidden = !0),
      (o("runCredit").textContent = ""),
      v(!(w || "gale" !== fe.map.id || L.best || L.purse || L.owned?.length || L.contracts?.length)),
      firstWatch?.sailing
        ? (o("chartNotice").hidden = !0)
        : S
          ? _e(
              matchMedia("(pointer: coarse)").matches
                ? "Hold the water toward a crate, or drag the round pad. The tide waits until you steer."
                : "Hold the water toward a crate, or steer with WASD or the arrows. The tide waits for you.",
              1 / 0,
            )
          : _e(
              fe.map.eddies
                ? "Watch the dotted currents. Cut ahead of a drifting timber bundle and tow it home."
                : fe.map.expedition
                  ? "90 seconds. Hook freight and unload at " + fe.map.docks[0].name + " as often as you like."
                  : fe.map.sling
                    ? "Swing the marked freight toward the receiver, then press Cast."
                    : fe.map.id === "maze"
                      ? "Follow the lamps to find freight. Tow it back to Wreck Gate."
                      : "Hook the first crate just off " + fe.map.docks[0].name + ".",
              4,
            ),
      ht(),
      R(285, 0.19),
      o("launch").blur());
  } // Record only charts opened by a real settlement on this voyage. A shift can
  // unload more than once, so carry discoveries through to its one closing receipt.
  // Nothing is stored in the player's save; a replay starts with a different run.
  const openedByVoyage = new WeakMap();
  function settleWithMapCheck(credit, progress, run) {
    const wasLocked = Object.keys(e.MAPS).filter((id) => !e.canSailPort(progress, id));
    const paid = credit(progress, run);
    const opened = paid > 0 ? wasLocked.filter((id) => e.canSailPort(progress, id)) : [];
    if (opened.length) {
      const recorded = openedByVoyage.get(run) || new Set();
      opened.forEach((id) => recorded.add(id));
      openedByVoyage.set(run, recorded);
    }
    return { paid, opened };
  }
  const mapNames = (ids) => ids.map((id) => e.MAPS[id].name);
  const voyageDiscoveries = (run) => Array.from(openedByVoyage.get(run) || []);
  function mapUnlockMessage(ids) {
    return ids.length
      ? (ids.length === 1 ? "New map unlocked: " : "New maps unlocked: ") + mapNames(ids).join(" · ") + "."
      : "";
  }
  function showMapUnlocks(ids) {
    const notice = o("mapUnlockNotice");
    notice.hidden = !ids.length;
    o("mapUnlockHeading").textContent = ids.length
      ? ids.length === 1
        ? "NEW MAP UNLOCKED"
        : "NEW MAPS UNLOCKED"
      : "";
    o("mapUnlockNames").textContent = mapNames(ids).join(" · ");
  }
  const at = o("bank");
  let rt = null,
    it = -1 / 0;
  function st() {
    if (!towSave.canChange()) return;
    if (Oe.open || "run" !== fe.phase) return;
    const t = fe.cargo;
    if (!e.finish(fe, "bank")) return _e(e.dockCall(fe).detail, 2.5, !0), void ht();
    !(function (e, t) {
      if (!t.length || k.matches) return;
      const { b: o, berth: n } = e,
        a = "east" === n.side,
        r = performance.now() / 1e3,
        i = Math.min(0.085, 0.32 / Math.max(1, t.length - 1));
      t.forEach((t, s) => {
        const l = { ...t, snag: 0 };
        l.cradled && ((l.x = o.x - 6 * Math.cos(o.a)), (l.y = o.y - 6 * Math.sin(o.a)), (l.a = o.a));
        const d = s % 2 ? 26 : 55;
        ee.push({ boat: o, start: r + s * i, o: l, x: a ? e.map.w - d : d, y: n.y - 46 });
      });
    })(fe, t),
      ct(),
      ht();
  }
  // Settle immediately. Keep the dock in view until the last crate lands,
  // then sweep the chart into the tug before handing over to the receipt.
  const bankLanding = document.createElement("div");
  bankLanding.id = "bankLanding";
  bankLanding.hidden = true;
  const bankQuay = document.createElement("small"),
    bankAmount = document.createElement("strong");
  bankLanding.setAttribute("aria-hidden", "true"); // #status announces the outcome.
  bankLanding.append(bankQuay, bankAmount);
  o("game").append(bankLanding);
  const voyageFadeSeconds = 0.56;
  let voyageFadeStarts = 0,
    bankLandingUntil = 0;
  function showFinishSequence(banked) {
    if (k.matches) {
      showVoyageReceipt();
      return;
    }
    const t = performance.now() / 1000;
    const liftEnd = banked
      ? ee.reduce((end, load) => (load.boat === fe.b ? Math.max(end, load.start + 0.74) : end), t)
      : t;
    voyageFadeStarts = liftEnd;
    bankLandingUntil = liftEnd + voyageFadeSeconds;
    bankQuay.textContent = banked ? fe.berth.name : fe.map.name;
    bankAmount.textContent = banked
      ? "Banked $" + fe.score
      : fe.reason === "time"
        ? "Tide turned"
        : "Hull lost";
    document.body.dataset.voyage = liftEnd > t ? "banking" : "finishing";
    bankLanding.hidden = false;
  }
  function showVoyageReceipt() {
    bankLandingUntil = 0;
    bankLanding.hidden = true;
    document.body.dataset.voyage = "result";
    const sheet = o("sheet");
    sheet.hidden = false;
    firstWatch?.receipt(fe);
    if (matchMedia("(max-width: 559px) and (max-height: 250px)").matches) {
      // At this size the receipt scrolls. Start on the result, not a clipped button.
      sheet.scrollTop = 0;
      const heading = o("sheetTitle");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    } else o("launch").focus({ preventScroll: true });
  }

  function paintVoyageFinish(clock) {
    if (!bankLandingUntil) return;
    if (k.matches || clock >= bankLandingUntil) {
      showVoyageReceipt();
      return;
    }
    if (clock < voyageFadeStarts) return;
    if (document.body.dataset.voyage !== "finishing") document.body.dataset.voyage = "finishing";
    // Camera positions use world coordinates. Composite in physical pixels so the
    // retreating edge stays round even at high DPI or during a viewport resize.
    const W = n.width,
      H = n.height,
      xy = (v, max) => Math.max(0, Math.min(max, v));
    const x = xy(((fe.b.x - c) * W) / l, W),
      y = xy(((fe.b.y - h) * H) / d, H);
    const distance = Math.hypot(Math.max(x, W - x), Math.max(y, H - y));
    const feather = Math.min(distance * 0.23, Math.min(W, H) * 0.23);
    const progress = Math.max(0, (clock - voyageFadeStarts) / voyageFadeSeconds);
    const travel = progress * progress * (3 - 2 * progress);
    const radius = (distance + 2 * feather) * (1 - travel) - feather;
    const outer = Math.max(0.001, radius + feather),
      inner = Math.max(0, radius - feather);
    const opacity = Math.min(1, outer / (2 * feather)),
      alpha = opacity * opacity * (3 - 2 * opacity);
    a.save();
    a.setTransform(1, 0, 0, 1, 0, 0);
    a.globalCompositeOperation = "destination-in";
    const edge = a.createRadialGradient(x, y, inner, x, y, outer);
    edge.addColorStop(0, "rgba(0,0,0," + alpha + ")");
    edge.addColorStop(0.27, "rgba(0,0,0," + 0.82 * alpha + ")");
    edge.addColorStop(0.73, "rgba(0,0,0," + 0.18 * alpha + ")");
    edge.addColorStop(1, "transparent");
    a.fillStyle = edge;
    a.fillRect(0, 0, W, H);
    a.restore();
  }

  function lt() {
    if (((E = null), ke)) return;
    (ke = !0), (o("brief").open = !1), (o("chartNotice").hidden = !0);
    const { paid: n } = settleWithMapCheck(e.creditBank, L, fe);
    const newMaps = voyageDiscoveries(fe);
    showMapUnlocks(newMaps);
    if (
      (n && B(),
      (function () {
        const e = tt(fe.newMarks || []),
          t = o("markSlip");
        (t.hidden = !e), (t.textContent = e ? "Earned: " + e + " · Filed in Boat shed." : "");
      })(),
      fe.map.expedition)
    ) {
      Ye(fe.forfeit, 0, !0),
        (De.hidden = !qe),
        (o("sheetKicker").textContent =
          "time" === fe.reason ? "END OF WATCH · 90-SECOND SHIFT" : "HULL LOST · SHIFT CLOSED"),
        (o("sheetTitle").textContent = "$" + fe.deposited + " unloaded"),
        (o("sheetCopy").textContent =
          ("pushfork" === fe.wreckSource
            ? "Your bow load caught the bank. "
            : "skim" === fe.wreckSource
              ? "The wide net caught the bank. "
              : "") +
          fe.delivered +
          (1 === fe.delivered ? " piece" : " pieces") +
          " across " +
          fe.trips +
          " unload" +
          (1 === fe.trips ? "" : "s") +
          ". " +
          (fe.forfeit ? "$" + fe.forfeit + " still on the line was lost." : "No unpaid cargo on the line.") +
          (fe.highlineUnrecovered
            ? " $" + fe.highlineUnrecovered + " left at the derrick was never sold."
            : "") +
          " Your unloaded pay is safe."),
        (o("status").textContent = o("sheetCopy").textContent),
        (o("runCredit").textContent = "· $" + fe.deposited + " this shift");
      const n = newMaps.length
        ? "Choose your next map in Harbours."
        : fe.map.id === "cable" && !e.canSailPort(L, "lantern")
          ? "Unload $300 in one Cable Sound shift to open Lantern Narrows."
          : fe.map.id === "boom" && !e.canSailPort(L, "needle")
            ? "Unload $250 in one Boomtown shift to open Needle Pass."
            : "";
      return (
        (o("contractNote").hidden = !n),
        (o("contractNote").textContent = n),
        (o("launch").textContent = "Start next shift"),
        wt(),
        xt(),
        R(fe.deposited ? 440 : 130, 0.3),
        void showFinishSequence(false)
      );
    }
    const a = "bank" === fe.reason;
    (o("sheetKicker").textContent = a
      ? fe.berth.name.toUpperCase() + " · TOW RECEIPT"
      : "time" === fe.reason
        ? "TIDE WINDOW CLOSED"
        : "COAST GUARD REPORT"),
      (o("sheetTitle").textContent = a
        ? "Banked $" + fe.score
        : "time" === fe.reason
          ? "Tide turned"
          : "Hull lost");
    const r = (fe.tickets || []).reduce((e, t) => e + t.value, 0),
      i =
        (r ? " Cast ticket +$" + r + "." : "") +
        (fe.pairBonus ? " Bell pair +$" + fe.pairBonus + "." : "") +
        (fe.bonus ? " Long tow +$" + fe.bonus + "." : "") +
        (fe.fuelBonus ? " Ferry fuel +$" + fe.fuelBonus + "." : ""),
      s =
        !a || "gale" !== fe.map.id || fe.stamp
          ? ""
          : L.contracts.includes("bells") && !L.contracts.includes("motors")
            ? " Next contract: bring any two motors in a tow of four or more. Keep all three hull points and lose no cargo."
            : fe.pairBonus
              ? ""
              : " Next run: both brass bells together pay an extra $" + e.BELL_PAIR + ".",
      l =
        "tow" === fe.wreckSource
          ? "Your own tow took the last hull point. Give trailing cargo room when you turn."
          : "The rocks took the hull. Leave room on turns for the boat and its trailing cargo.";
    (o("sheetCopy").textContent = a
      ? fe.cashCount +
        (1 === fe.cashCount ? " piece" : " pieces") +
        " delivered." +
        i +
        " " +
        Math.ceil((fe.map.round || t) - fe.t) +
        " seconds to spare." +
        s
      : "time" === fe.reason
        ? "An unbanked tow earns nothing. Try turning home before the last ten seconds."
        : l),
      (o("status").textContent = a
        ? "Banked $" + fe.score + ". Purse: $" + L.purse + "."
        : "time" === fe.reason
          ? "Tide turned. Nothing banked."
          : "Hull lost. Nothing banked."),
      (o("runCredit").textContent = n ? "· +$" + n + " this run" : "· Nothing banked");
    const d =
      ("slingwater" === fe.slingStamp
        ? "Slingwater Mill cast stamp earned."
        : "fiddler" === fe.slingStamp
          ? "Fiddler’s Elbow cast completed."
          : fe.map.sling && r
            ? a
              ? "Cast ticket paid at " + fe.berth.name + "."
              : "Cast ticket lost before banking."
            : "") ||
      ("cutwater" === fe.map.id
        ? Je()
        : fe.stamp
          ? je[fe.stamp] +
            " complete. " +
            (e.canSailReach(L)
              ? "Both Gale Point contracts complete."
              : "1 of 2 harbour contracts. Check the Boat shed.")
          : "");
    (o("contractNote").hidden = !d),
      (o("contractNote").textContent = d),
      d && (o("status").textContent += " " + d),
      (o("launch").textContent = "Cast off again"),
      wt(),
      xt(),
      R(a ? 440 : 130, 0.42);
    showFinishSequence(a);
  }
  const dt = new Set();
  function ct() {
    for (const t of fe.events.splice(0)) {
      if ((oe(fe, t), !k.matches)) {
        const e =
          "deposit" === t.type
            ? "shiftPaid"
            : "hook" === t.type
              ? "load"
              : "bump" === t.type
                ? "hull"
                : "lost" === t.type
                  ? "value"
                  : null;
        e &&
          o(e)?.animate?.(
            [{ color: "#fffef0", transform: "translateY(-2px)" }, { transform: "translateY(0)" }],
            { duration: 310, easing: "ease-out" },
          );
      }
      if ("deposit" === t.type) {
        Ye(t.amount, t.count);
        const n = fe.newMarks?.length || 0;
        const { paid, opened } = settleWithMapCheck(e.creditDeposit, L, fe);
        if (paid) B();
        const r = mapUnlockMessage(opened),
          i = tt((fe.newMarks || []).slice(n)),
          s = [
            t.pilotFare ? "pilot fare +$" + t.pilotFare : "",
            t.bonus ? "bond +$" + t.bonus : "",
            t.manifestBonus ? "manifest +$" + t.manifestBonus : "",
            t.berthBonus ? "soft berth +$" + t.berthBonus : "",
            t.backhaulBonus ? "backhaul +$" + t.backhaulBonus : "",
            t.warrantBonus ? "warrant +$" + t.warrantBonus : "",
            t.soundingBonus ? "soundings +$" + t.soundingBonus : "",
          ].filter(Boolean),
          l = e.patchGuide?.(fe),
          d = l && !l.late ? "Hold Brake " + l.duration + "s to patch." : "";
        _e(
          "Unloaded $" +
            t.amount +
            (s.length ? " (" + s.join(", ") + ")" : "") +
            ". $" +
            fe.deposited +
            " unloaded this shift. " +
            ([r, i ? "Earned: " + i + "." : "", t.warrantNote, d].filter(Boolean).join(" ") ||
              "Head out again."),
          i || r || d || t.warrantNote ? 5 : 3.5,
        ),
          R(560, 0.19);
      }
      if (
        ("warrantStart" === t.type &&
          _e(t.label + " warrant signed. Follow the numbered freight marks and unload each alone.", 3.1),
        "keeperSet" === t.type &&
          _e(
            t.closed ? "Hand hooks set. Stop by your chosen piece and use Hook." : "Automatic hooks open.",
            3.4,
          ),
        "handStart" === t.type &&
          (_e("Making fast by hand. Helm held for " + t.seconds + "s.", 1.5), R(305, 0.1)),
        "handMiss" === t.type && _e("Freight moved out of reach. Hand hooks are still set.", 2.1),
        "tongsStart" === t.type && (_e("Taking the bell frame off. Helm held for 2 seconds.", 2), R(281, 0.13)),
        "tongsCancel" === t.type && _e("Line no longer clear. The bell frame stays on.", 2.5),
        "tongsDone" === t.type &&
          (_e("Bell stripped: " + t.inset + " units narrower, −$" + t.fee + " on its bill.", 3.4),
          R(427, 0.16)),
        "shuntStart" === t.type &&
          (_e("The last two pieces are trading places. Helm held for " + t.seconds + "s.", 2.5), R(283, 0.13)),
        "shuntDone" === t.type &&
          (_e("$" + t.amount + " " + t.kind + " is now at the tail. Same tow bill.", 2.5), R(414, 0.14)),
        "forkWorking" === t.type &&
          (_e((t.stowing ? "Stowing" : "Fitting") + " the pusher fork · " + t.seconds + "s.", 2.4),
          R(284, 0.1)),
        "forkSet" === t.type && (_e("Fork ahead. The " + t.kind + " now leads every turn.", 3.4), R(360, 0.12)),
        "forkStow" === t.type && _e("Ordinary towline restored.", 2.2),
        "forkBlocked" === t.type && _e("Fork stopped. Make room at the bow.", 3),
        "liftWork" === t.type && (_e("Inflating the lift bag · helm held 2.2s.", 2.5), R(274, 0.12)),
        "liftSet" === t.type &&
          (_e("Lift bag made fast. Air starts when any part of the tow enters the drying pan.", 3.2),
          R(344, 0.12)),
        "liftAbort" === t.type && _e("The bag cannot open here. Give the freight more room."),
        "liftFinish" === t.type &&
          _e(
            "clear" === t.why
              ? "The last piece is clear. Bag deflated."
              : "spent" === t.why
                ? "The bag ran out of air. The tow drags again at low water."
                : "Lift bag deflated.",
            3,
          ),
        "skimSet" === t.type &&
          (_e("Net out to " + (t.side < 0 ? "port" : "starboard") + ". Steer past the light freight.", 3),
          R(285, 0.13)),
        "skimCatch" === t.type &&
          (_e("Net caught a " + t.kind + " worth $" + t.value + " · " + t.count + "/2.", 2.7), R(403, 0.1)),
        "skimOff" === t.type &&
          _e(
            "foul" === t.why
              ? "The net fouled and snapped."
              : "full" === t.why
                ? "Two pieces on the line. Net in."
                : "Net hauled in.",
            2.5,
          ),
        "brakeBoomRig" === t.type &&
          (_e("Fastening the boom brake. Steer or Brake to let go.", 2.4), R(284, 0.12)),
        "brakeBoomCancel" === t.type && _e("Boom brake not thrown. You can try again.", 2.4),
        "brakeBoomSet" === t.type &&
          (_e("Timber slowed. Leave " + t.name + " and intercept it.", 3.5), R(354, 0.13)),
        "brakeBoomRelease" === t.type &&
          "hook" !== t.why &&
          _e(
            "line" === t.why
              ? "The brake line fouled; timber drifting freely."
              : "Brake let go. Timber drifting freely.",
            2.6,
          ),
        "highlineRig" === t.type &&
          (_e("Rigging the tail " + t.kind + ". Steer or Brake to cancel.", 2.6), R(285, 0.12)),
        "highlineCancel" === t.type && _e("Highline not sent. Your tail is still on the tow.", 2.6),
        "highlineSent" === t.type &&
          (_e("Tail on the wire. Use the gap to reach " + t.to + ".", 4), R(370, 0.11)),
        "highlineLanded" === t.type &&
          (_e(
            t.kind[0].toUpperCase() + t.kind.slice(1) + " is at " + t.to + ". Hook it and unload at home.",
            4,
          ),
          R(421, 0.16)),
        "drogueRig" === t.type && _e("Opening the drag cone. Hold still.", 2.4),
        "drogueSet" === t.type && (_e("Cone open. Ease round and Brake to recover.", 3), R(294, 0.13)),
        "drogueEnd" === t.type &&
          "quay" !== t.reason &&
          _e(
            "part" === t.reason
              ? "Drogue line parted under load."
              : "foul" === t.reason
                ? "Cone fouled against the bank."
                : "recover" === t.reason
                  ? "Drogue recovered. The tow follows normally."
                  : "Drogue is off the tow.",
            2.7,
          ),
        "highlineRecovered" === t.type && _e("Highline freight hooked again. Still needs the quay.", 3.3),
        "cutaway" === t.type &&
          (_e(t.count + " released · $" + t.loss + " lost from that freight. Sail clear before recovery.", 3.8),
          R(238, 0.12)),
        "beamStart" === t.type &&
          (_e((t.stowing ? "Stowing" : "Fitting") + " the crossbeam · helm held " + t.seconds + "s.", 2.6),
          R(284, 0.12)),
        "beamSet" === t.type &&
          (_e("Crossbeam set. Your tow is shorter, now wider. Other hooks closed.", 3.2), R(406, 0.14)),
        "beamStowed" === t.type &&
          (_e("Pieces in line again. Automatic hooks resume unless set to hand only.", 3.2), R(397, 0.13)),
        "beamRefused" === t.type && _e("Keep clear of the bank before re-rigging.", 2.6),
        "handoffWork" === t.type &&
          (_e(
            ("park" === t.mode ? "Making the tow fast" : "Taking the end") + " · helm held " + t.seconds + "s.",
            2,
          ),
          R(290, 0.11)),
        "handoffParked" === t.type &&
          (_e(t.count + " pieces moored, no pay yet. Sail clear; return to either end.", 4), R(355, 0.13)),
        "handoffJoined" === t.type &&
          (_e(
            t.count + " pieces rehooked" + (t.back ? " in reverse order" : "") + ". Still needs the quay.",
            3.8,
          ),
          R(423, 0.13)),
        "collarStart" === t.type &&
          (_e("Fitting the heavy collar. Helm held for " + t.seconds + "s.", 2.6), R(265, 0.15)),
        "collarSet" === t.type &&
          (_e("The " + t.kind + " swings. This heavy cast travels less far; one attempt.", 3.2), R(376, 0.14)),
        "collarMiss" === t.type &&
          _e(
            "Heavy cast missed. Rehook the " + t.kind + " at −$" + t.loss + ". Your first ticket is safe.",
            3.8,
          ),
        "cradleStart" === t.type &&
          (_e("Hoisting the freight. Helm held for " + t.seconds + " seconds.", 2), R(281, 0.12)),
        "cradled" === t.type &&
          (_e("Made fast on deck. Bank it as usual; it still takes a slot.", 3), R(423, 0.16)),
        "drumStart" === t.type &&
          (_e(t.out ? "Paying out the towline…" : "Winding in the towline…", 1.4), R(315, 0.12)),
        "drumDone" === t.type &&
          _e(
            t.reach ? "First line longer by " + t.reach + " units. Leave room behind." : "First line wound in.",
            2.5,
          ),
        "grapnelOut" === t.type &&
          (_e("Line out. Hold still to reel in; steer or brake to let go.", 2.2), R(312, 0.12)),
        "grapnelSlack" === t.type && _e("Grapnel loose. The cargo stays where the line left it.", 1.8),
        "kedgeStart" === t.type &&
          (_e("Hauling to the buoy. Steer or brake to cast loose.", 2.45), R(308, 0.12)),
        "blockOn" === t.type && (_e("Lead set. Steer away: your tow will round the buoy.", 2.5), R(262, 0.14)),
        "blockOff" === t.type)
      ) {
        _e(
          ("through" === t.why
            ? "Lead piece through. "
            : "slipped" === t.why
              ? "Block slipped. "
              : "Lead came free. ") + (t.hauling ? "Taking in spare line." : "Towing direct."),
          2.1,
        );
      }
      if (
        ("turnBite" === t.type &&
          (_e("Spring caught. Slip or Brake for the heading you want.", 2.3), R(284, 0.13)),
        "turnSlipped" === t.type &&
          _e(
            "ground" === t.why
              ? "Spring slipped at the bank."
              : "rope" === t.why
                ? "Spring fouled the bank; line slipped."
                : "Spring slipped. You have the helm.",
            1.8,
          ),
        "scullSet" === t.type &&
          ((o("status").textContent =
            "Beam scull set. Steer toward either painted arrow; Brake returns the helm."),
          R(276, 0.1)),
        "scullStow" === t.type &&
          "contact" !== t.why &&
          (o("status").textContent =
            "reach" === t.why
              ? "End of stroke. Release steering to take the helm."
              : "snag" === t.why
                ? "Tow straining. Release steering to take the helm."
                : "Beam scull stowed."),
        "sluiceCrank" === t.type &&
          ((o("status").textContent = "Winding " + t.name.toLowerCase() + ". Hold still until it opens."),
          R(290, 0.1)),
        "rollerArm" === t.type &&
          (o("status").textContent = "Roller rigged. Brush the rock with that side, not the bow."),
        "rollerCatch" === t.type && (o("status").textContent = "Shoe rolling. Brake to slip early."),
        "rollerSlip" === t.type &&
          (o("status").textContent =
            "bad angle" === t.why
              ? "The shoe missed. A wrong-side or square hit is a normal collision."
              : "window" === t.why
                ? "Roller window over. Stop to rig it again."
                : "Roller slipped. Helm is yours."),
        "quantSet" === t.type &&
          (o("status").textContent = "Center the helm. Push toward the arrow when the tick enters brass."),
        "quantPlant" === t.type &&
          (o("status").textContent = "Pole bit. Let the helm return to center before the next stroke."),
        "quantEnd" === t.type &&
          (o("status").textContent =
            "miss" === t.why || "late" === t.why
              ? "Pole missed its bite. Back on the motor."
              : "Poles stowed. Helm is yours."),
        "sluiceCancel" === t.type && (o("status").textContent = "Sluice wheel let go. The gate stayed shut."),
        "sluiceOpen" === t.type &&
          ((o("status").textContent = t.name + " open for " + t.seconds + "s. Sail between the rails."),
          R(388, 0.14)),
        "sluiceShut" === t.type && R(196, 0.16),
        "lugUp" === t.type &&
          _e(
            "Lug sail up. The red pennant points downwind. Steer across it to make speed; Brake lowers sail.",
            3.7,
          ),
        "lugDown" === t.type &&
          _e(
            "ground" === t.why || "tow" === t.why
              ? "Lug down after contact. Motor back on."
              : "Lug down. Motor back on.",
            2,
          ),
        "stropArmed" === t.type &&
          _e("Rock strop rigged. If this piece sticks, the tug holds and you work the winch.", 2.6),
        "stropTight" === t.type &&
          _e(
            "Tow caught! Release steering, then left or right walks the cargo around the rock. Brake lets go.",
            4.7,
          ),
        "stropJammed" === t.type && _e("No room on that side. Try winding the other way.", 2.1),
        "stropOff" === t.type &&
          _e(
            "clear" === t.why
              ? "Clear lead. Tug helm restored."
              : "spent" === t.why
                ? "End of strop. Steer away before the tow parts."
                : "Rock strop stowed. Tug helm restored.",
            2,
          ),
        "ferryClip" === t.type &&
          _e(
            "Ferry wire on. Aim diagonally against the copper pennant toward the landing you want. Brake holds.",
            4,
          ),
        "ferryLoose" === t.type &&
          _e(
            "landing" === t.why
              ? "Opposite ferry ring. Helm free."
              : "line" === t.why
                ? "Wire fouled on the bank. Helm free."
                : "ground" === t.why || "tow" === t.why
                  ? "Ferry bridle parted on impact."
                  : "Ferry wire slipped. Helm free.",
            2.3,
          ),
        "guyFast" === t.type && _e("Guy belayed to your tug. Cast to launch. Cast again to slip it.", 3),
        "guyOff" === t.type &&
          _e("parted" === t.why ? "The check guy parted. Freight is running free." : "Check guy slipped.", 2),
        "packetCalled" === t.type && _e("Pilot launch under way. Meet the red roof with freight in tow.", 3),
        "packetNear" === t.type &&
          _e("Pilot speed set. Steer to close, release to match speed; Brake falls back.", 3.2),
        "packetAway" === t.type &&
          _e(
            "fenders" === t.why
              ? "Too close. The launch will try again on its next straight."
              : "Pilot ladder in. Full helm restored.",
            2.6,
          ),
        "pilotAboard" === t.type && (_e("Pilot aboard · $68 at your next safe unload.", 3), R(437, 0.16)),
        "pilotUnpaid" === t.type && (o("impactStatus").textContent += " The pilot fare will not pay."),
        "sweepOn" === t.type &&
          (_e("You have the tail. Left / right work the oar. Brake returns to the helm.", 3), R(315, 0.12)),
        "sweepOff" === t.type &&
          _e(
            "tow" === t.why
              ? "Tow changed. Back at the helm."
              : "bank" === t.why
                ? "Tug struck the bank. Back at the helm."
                : "Back at the tug’s helm.",
            1.7,
          ),
        "leadLowered" === t.type &&
          (_e("Lead down. Follow the chalk lane. Stop on the numbered cross.", 3.3), R(328, 0.13)),
        "leadReading" === t.type &&
          (_e("Reading " + t.n + " in. Seal for $" + t.fee + " at home, or try the next cross.", 3.1),
          R(404, 0.14)),
        "leadSealed" === t.type &&
          (_e("Book sealed for $" + t.fee + ". Bring the tagged freight home.", 3.1), R(445, 0.15)),
        "leadSpoiled" === t.type &&
          _e(
            "lane" === t.why
              ? "Outside the sounding lane. No survey fee; your freight still sells."
              : "freight" === t.why
                ? "Tagged freight lost. Survey slip void."
                : "Lead taken in. No survey filed.",
            2.8,
          ),
        "pawl" === t.type && (_e("Changing hand. The cast is held until the pawl seats.", 2.4), R(284, 0.14)),
        "pawlDone" === t.type && _e("Opposite swing. Pick your release point.", 2),
        "quarters" === t.type && (_e("Walking the load around the stern. Helm held.", 2.35), R(291, 0.12)),
        "quartered" === t.type && _e("Made fast on the " + (t.side < 0 ? "port" : "starboard") + " side.", 2),
        "astern" === t.type && (_e("Dead slow astern. Steer or brake to stop.", 1.9), R(245, 0.11)),
        "benchStart" === t.type && (_e("Mending freight. Hold still for 2.5 seconds.", 2), R(305, 0.12)),
        "benchCancel" === t.type && _e("Tools stowed. No crate spent.", 1.65),
        "benchDone" === t.type &&
          (_e(
            "Crate used. $" +
              t.restored +
              " of dents mended; " +
              (t.net > 0 ? "$" + t.net + " gained" : t.net < 0 ? "$" + -t.net + " lost" : "no change") +
              " on the tow bill.",
            3.25,
          ),
          R(398, 0.13)),
        "chafe" === t.type && (_e("Tow close to rock. Give the marked piece room.", 1.35), R(580, 0.11)),
        "lash" === t.type &&
          (_e(
            "Lashed " +
              (t.side > 0 ? "starboard (right)" : "port (left)") +
              ". One piece only; leave room on that side.",
            3.5,
          ),
          R(406, 0.12)),
        "unlash" === t.type &&
          (_e("Back on the towline. Other freight can be hooked again.", 2.5), R(348, 0.12)),
        "stage" === t.type &&
          (_e("Tail staged at the flag. No payment yet; come back for it.", 3.25), R(315, 0.15)),
        "boomFix" === t.type &&
          _e("Timber sighted. The time marks stay put when you move; meet the bundle there.", 3.3),
        "gatherLine" === t.type && _e("Gathering Winch · rear tow closing. Release Brake to pay out.", 2.8),
        "patch" === t.type &&
          (_e("Hull patched. One point restored; the tide is still running.", 3.2), R(445, 0.2)),
        "hook" === t.type && "bell" === t.kind)
      ) {
        const o = e.payout(fe).pairBonus > 0,
          n = fe.map.salvage.filter((e) => "bell" === e[3]).length > 1;
        _e(
          o
            ? "Bell pair aboard. Bank together for +$" + e.BELL_PAIR + "."
            : "Brass bell aboard · $" +
                t.amount +
                "." +
                (n ? " Tow a second bell for +$" + e.BELL_PAIR + "." : ""),
          3.3,
        ),
          R(o ? 590 : 475, 0.23);
      } else
        "hook" === t.type && "drum" === t.kind && "cutwater" === fe.map.id
          ? (_e("Fuel drum aboard. Ferry Slip pays +$" + e.FERRY_FUEL + " per tow.", 3.3), R(470, 0.19))
          : "hook" === t.type && t.timber
            ? (_e("Timber secured · $" + t.amount + ". Tow it back to Sawpit Slip.", 3), R(470, 0.18))
            : "hook" === t.type &&
              (_e(
                1 === fe.cargo.length && !firstWatch?.sailing
                  ? "Hooked $" + t.amount + ". Follow the dock arrow to cash out, or tow more."
                  : "Hooked $" + t.amount + " in salvage.",
              ),
              R(430, 0.16));
      if ("hook" === t.type) {
        const t = e.deckGuide(fe);
        !t ||
          ("lash" !== t.id && "stage" !== t.id) ||
          dt.has(t.id) ||
          (dt.add(t.id),
          _e(
            "lash" === t.id
              ? "One piece hooked. Stop for Lash to carry it alongside, or keep towing."
              : "Stop for Stage tail to leave one piece at a buoy, or keep your whole tow.",
            3.4,
          ));
      }
      "spring" === t.type &&
        (_e(
          "Spring post caught " +
            t.name +
            ". " +
            (fe.map.sling.ax ? "Brake and lead left of the jaws." : "Brake, then cast at the receiver."),
          4.2,
        ),
        R(370, 0.18)),
        "castLand" === t.type &&
          (_e(
            (t.precision ? "Dead-centre cast: +$" + t.precision + "." : "Made the receiver.") +
              " Bank the $" +
              t.amount +
              " ticket at either dock.",
            4,
          ),
          R(550, 0.18)),
        "castMiss" === t.type && _e("Missed the receiver. Hook the loose freight and try again.", 3),
        "bump" === t.type && (et(t), R(122, 0.2)),
        "snag" === t.type && (fe.stropOn || _e("Tow snagged. Swing away from the rocks.", 1.6), R(184, 0.14)),
        "lost" === t.type &&
          (_e(
            t.pairSplit
              ? "Bell pair lost. Rehook the loose bells to earn the pair bonus."
              : "Tow broke! Loose salvage can be hooked again.",
          ),
          R(152, 0.31)),
        "sharkChase" === t.type && (_e("Shark! Outrun it, or get back inside a dock circle.", 2), R(300, 0.1)),
        "shark" === t.type &&
          (_e(
            t.count
              ? "A shark hit the tug! All " + t.count + " pieces drifted loose. Hook them again."
              : "A shark rammed the tug.",
            3.2,
          ),
          R(80, 0.45)),
        "result" === t.type && lt();
    }
  }
  const towTotalEl = o("value"),
    towMathEl = o("towMath"),
    towMathChart = n.closest(".chart");
  let lastTowMath = "";
  new ResizeObserver(() => {
    const height = towMathEl.hidden ? 0 : Math.ceil(towMathEl.getBoundingClientRect().height);
    towMathChart.style.setProperty("--tow-math-height", height + "px");
  }).observe(towMathEl);
  function renderTowValue() {
    const bill = e.bankQuote(fe),
      total = "$" + bill.total;
    if (towTotalEl.textContent !== total) towTotalEl.textContent = total;
    // payout.amount includes cast tickets, unlike the raw freight sum.
    const tickets = (fe.tickets || []).reduce((sum, ticket) => sum + ticket.value, 0);
    const bonuses = [
      [tickets, "Cast ticket"],
      [bill.bonus, "Long tow"],
      [bill.pairBonus, "Bell pair"],
      [bill.surveyBonus, "Freight bond"],
      [bill.manifestBonus, "Manifest"],
      [bill.fuelBonus, "Fuel"],
      [bill.berthBonus, "Soft berth"],
      [bill.backhaulBonus, "Backhaul"],
      [bill.warrantBonus, "Warrant"],
      [bill.soundingBonus, "Survey slip"],
      [bill.pilotFare, "Pilot fare"],
    ].filter(([amount]) => amount > 0);
    const parts = bonuses.length
      ? [
          "$" + (bill.amount - tickets) + " freight",
          ...bonuses.map(([amount, label]) => "+$" + amount + " " + label),
        ]
      : [];
    const key = parts.join("|");
    if (lastTowMath === key) return;
    lastTowMath = key;
    towMathEl.hidden = !parts.length;
    towMathEl.replaceChildren(
      ...parts.map((part) => {
        const el = document.createElement("span");
        el.textContent = part;
        return el;
      }),
    );
  }

  function updateFirstWatch(dock) {
    if (firstWatch?.sailing) firstWatch.update(fe, dock, c, h, l, d);
  }
  function ht() {
    const n = Math.max(0, Math.ceil((fe.map.round || t) - fe.t)),
      a = Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"),
      r = e.patchGuide?.(fe),
      i = e.deckGuide(fe),
      s = o("yardCall"),
      l = e.sortingStatus(fe),
      d = e.kedgeOrder(fe),
      c = e.benchOrder(fe),
      h = e.warrantStatus(fe),
      f = e.cradleGuide(fe),
      u = e.drumGuide(fe),
      p = e.keeperStatus(fe),
      y = e.tongsGuide(fe),
      g = e.shuntGuide(fe),
      m = e.collarGuide(fe),
      k = e.crossbeamGuide(fe),
      b = e.handoffGuide(fe),
      x = e.pushForkGuide(fe),
      w = e.cutawayGuide(fe),
      S = e.liftGuide(fe),
      C = e.skimGuide(fe),
      v = e.blockGuide(fe),
      M = e.sweepGuide(fe),
      L = e.soundingGuide(fe),
      T = e.springTurnGuide(fe),
      E = e.packetGuide(fe),
      B =
        "turn" === T?.mode
          ? "Slip spring"
          : "meet" === E?.mode
            ? "Pilot ladder"
            : "near" === E?.mode && E.ready
              ? "Meet pilot" + (matchMedia("(pointer: coarse)").matches ? "" : " · L")
              : T?.ready
                ? "Catch buoy"
                : "",
      R = e.ferryGuide(fe),
      P = e.guyGuide(fe),
      A = e.lugGuide(fe),
      D = e.stropGuide(fe),
      O = C?.active
        ? "Haul in net · " + Math.ceil(C.left) + "s"
        : S?.active
          ? S.entered
            ? "Lift bag · " + Math.ceil(S.left) + "s"
            : "Lift bag ready"
          : "working" === D?.mode
            ? "Free snag · " + Math.ceil(D.left) + "s"
            : "armed" === D?.mode
              ? "Stow strop"
              : A?.up
                ? "Lug · " + A.word
                : "on" === R?.mode
                  ? R.flow < 0.16
                    ? "Slip wire · slack"
                    : "Slip wire · tide " + R.compass
                  : "fast" === P?.mode
                    ? "Check guy fast"
                    : "flight" === P?.mode
                      ? "Check guy"
                      : P?.ready
                        ? "Rig check guy"
                        : R?.ready
                          ? "Board ferry wire"
                          : B ||
                            (M?.active
                              ? "Back to helm"
                              : "work" === L?.mode
                                ? L.n
                                  ? "Seal $" + L.fee + " slip"
                                  : "Sounding lead"
                                : "offer" === L?.mode && L.ready
                                  ? "Sounding station"
                                  : v?.on
                                    ? "Slip running line"
                                    : v
                                      ? "Rig at buoy"
                                      : e.pawlGuide(fe)
                                        ? "Spring orders"
                                        : h?.editable
                                          ? "Freight orders"
                                          : x?.ready
                                            ? x.stowing
                                              ? "Stow pusher fork"
                                              : "Fit pusher fork"
                                            : w
                                              ? "Cutaway cleat"
                                              : S
                                                ? S.ready
                                                  ? "Fit lift bag"
                                                  : "Stop for lift bag"
                                                : C
                                                  ? C.ready
                                                    ? "Skim net"
                                                    : "Stop for skim net"
                                                  : k?.ready
                                                    ? k.stowing
                                                      ? "Stow crossbeam"
                                                      : "Rig crossbeam"
                                                    : b?.ready
                                                      ? "park" === b.mode
                                                        ? "Moor whole line"
                                                        : "Rehook moored line"
                                                      : p?.ready
                                                        ? "Hook orders"
                                                        : m?.ready
                                                          ? "Chute collar"
                                                          : g?.ready
                                                            ? "Exchange tail pieces"
                                                            : y?.ready
                                                              ? "Bell frame"
                                                              : f?.ready
                                                                ? "Deck cradle"
                                                                : c?.ready || d?.ready
                                                                  ? "Buoy orders"
                                                                  : u?.ready
                                                                    ? "Towline drum"
                                                                    : e.quarterGuide(fe)?.ready
                                                                      ? "Shift alongside"
                                                                      : M
                                                                        ? "Tail oar"
                                                                        : "offer" === D?.mode
                                                                          ? "Rig rock strop"
                                                                          : e.sternGuide(fe)
                                                                            ? "Helm orders"
                                                                            : !h || h.failed || h.paid
                                                                              ? l?.editable
                                                                                ? "Choose freight"
                                                                                : "call" === E?.mode
                                                                                  ? "Pilot launch"
                                                                                  : "near" === T?.mode
                                                                                    ? "Turning buoy"
                                                                                    : "take" === b?.mode
                                                                                      ? "Moored line"
                                                                                      : fe.crossbeam && k
                                                                                        ? "Crossbeam"
                                                                                        : x
                                                                                          ? "Pusher fork"
                                                                                          : R
                                                                                            ? "Ferry landing"
                                                                                            : P
                                                                                              ? "Check guy"
                                                                                              : A
                                                                                                ? "Raise lug sail"
                                                                                                : ""
                                                                              : "Warrant " +
                                                                                (h.step + 1) +
                                                                                "/2"),
      N = e.scullGuide(fe),
      W = e.sluiceGuide(fe),
      G = e.boomBrakeGuide(fe),
      I = e.highlineGuide(fe),
      H =
        "rig" === G?.mode
          ? "Boom brake · rigging"
          : "rig" === I?.mode
            ? "Highline · rigging"
            : "offer" === G?.mode
              ? G.ready
                ? "Boom brake · throw"
                : "Boom brake · winch"
              : "offer" === I?.mode
                ? I.ready
                  ? "Highline · send tail"
                  : "Highline · ring"
                : "",
      $ = e.rollerGuide(fe),
      F = e.quantGuide(fe),
      q = e.drogueGuide(fe),
      K =
        "set" === q?.mode
          ? q.taut
            ? "Drogue · line taut"
            : "Drogue · " + Math.ceil(q.left) + "s"
          : "rig" === q?.mode
            ? "Drogue · opening"
            : q?.ready
              ? "Drogue · set cone"
              : "",
      U =
        H ||
        K ||
        ("riding" === $?.mode
          ? "Roller · Brake to slip"
          : "armed" === $?.mode
            ? "Roller · " + ($.side < 0 ? "port" : "starboard")
            : "work" === F?.mode
              ? F.drive
                ? "Quant · pushing"
                : F.beat < 0.4
                  ? "Quant · center the helm"
                  : "Plant pole " +
                    (function (e) {
                      const t = e.quantRig;
                      return t
                        ? ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"][
                            (Math.round((t.a + (t.side * Math.PI) / 2) / (Math.PI / 4)) + 8) % 8
                          ]
                        : "";
                    })(fe)
              : "offer" === F?.mode
                ? "Set quant poles"
                : "work" === N?.mode
                  ? "Beam scull · " + Math.ceil(N.left) + "u"
                  : "crank" === W?.mode
                    ? "Sluice wheel · " + Math.ceil(W.left) + "s"
                    : W?.ready
                      ? W.gate.name
                      : "Helm orders" === O && N
                        ? $
                          ? "Beam scull · roller"
                          : "Beam scull"
                        : O && "Helm orders" !== O
                          ? O
                          : N
                            ? $
                              ? "Beam scull · roller"
                              : "Beam scull"
                            : "offer" === W?.mode
                              ? W.gate.name
                              : $
                                ? "Roller shoe"
                                : O || "");
    if (
      ((s.hidden = !U),
      U && s.textContent !== U && (s.textContent = U),
      document.body.toggleAttribute("data-deck-action", !!i),
      Pe)
    ) {
      const t = Boolean(fe.map.sling && "run" === fe.phase),
        n = t && e.castGuide?.(fe);
      (Pe.hidden = !(t || i)), (Pe.disabled = i ? !i.ready : !t || !!fe.spring?.pawl || !!fe.collarJob);
      const a = "flight" === P?.mode,
        s = a
          ? "Slip guy"
          : i
            ? i.label
            : fe.collarJob
              ? "Fitting…"
              : fe.spring?.pawl
                ? "Changing hand"
                : "Cast";
      Pe.textContent !== s && (Pe.textContent = s),
        i
          ? (Pe.setAttribute("aria-label", i.label + ". " + i.detail), (Pe.title = i.detail))
          : Pe.removeAttribute("title"),
        (Pe.dataset.ready = String(Boolean(a || (i ? i.ready : n?.ready))));
      const l = o("slingStatus");
      if (
        l &&
        ((l.hidden = !(
          t ||
          r ||
          (fe.map.pan && "run" === fe.phase) ||
          "working" === G?.mode ||
          "carry" === I?.mode ||
          "landed" === I?.mode ||
          "set" === q?.mode
        )),
        t)
      ) {
        const t = (fe.tickets || []).reduce((e, t) => e + t.value, 0),
          o = n?.precisionBonus ? " · Centre +$" + n.precisionBonus : "",
          r = e.collarCargo(fe),
          i = a
            ? "Check guy running · Cast (E) slips the line"
            : fe.guyFast
              ? "Check guy belayed to this tug · Cast to launch"
              : n?.collared
                ? "Heavy cast · shorter throw · one attempt"
                : fe.collarJob
                  ? "Fitting the heavy collar…"
                  : t
                    ? "Ticket $" +
                      t +
                      (r ? " · optional " + r.kind + " cast at the post" : " · bank at either dock")
                    : n?.sight
                      ? "Release Sight · dotted line shows heading" + o
                      : n?.ready
                        ? (fe.map.sling.ax
                            ? "Brake to slow · Cast (E) left of the jaws"
                            : "Brake to slow · Cast (E) at the receiver") + o
                        : n?.detail || "Hook marked freight";
        l.textContent !== i && (l.textContent = i);
      }
      n &&
        Pe.setAttribute(
          "aria-label",
          a
            ? "Slip the check guy and release the freight."
            : "Cast freight. " + (n.detail || "Release the slingshot freight."),
        );
    }
    if (fe.map.pan && "run" === fe.phase && !r) {
      const t = e.panSounding(fe),
        n = o("slingStatus");
      n.hidden = !1;
      const a = fe.map.pan;
      let r = "";
      if (t.held) {
        const o = fe.cargo.reduce((t, o) => t + Number(e.sitsOnPan(a, o)), 0);
        r = t.shoes
          ? "Low-Water Shoes · " + (30 + t.shoes) + "% thrust"
          : e.sitsOnPan(a, fe.b)
            ? "Tow dragging · tug on mud"
            : "Tow dragging · " + o + (1 === o ? " crate" : " crates") + " still in pan";
      } else
        fe.liftBag
          ? (r = fe.liftBag.entered
              ? "Lift bag · " + Math.ceil(fe.liftBag.left) + "s air left"
              : "Lift bag · air starts in pan")
          : !t.high && t.inPan && fe.cargo.length && (r = "Light tow clears");
      const i = (t.high ? "High water" : "Low water") + " · " + t.seconds + "s to " + (t.high ? "low" : "high");
      n.textContent !== i + r && (n.replaceChildren(i), r && n.append(document.createElement("br"), r));
    }
    if (r) {
      const e = o("slingStatus"),
        t = matchMedia("(pointer: coarse)").matches ? "Brake" : "Space",
        n = r.late
          ? "Too late to patch the hull."
          : r.working
            ? "Patching hull · " + r.left + "s left"
            : "Hold " + t + " " + r.duration + "s to patch.";
      (e.hidden = !1), e.textContent !== n && (e.textContent = n);
    }
    if ("work" === N?.mode && "run" === fe.phase) {
      const e = o("slingStatus"),
        t = "STEER ACROSS BOW · " + Math.ceil(N.left) + "u · BRAKE TO STOW";
      (e.hidden = !1), e.textContent !== t && (e.textContent = t);
    }
    if (W && "offer" !== W.mode && "run" === fe.phase && "work" !== N?.mode) {
      const e = o("slingStatus"),
        t =
          "crank" === W.mode
            ? "WINDING · HOLD STILL"
            : "open" === W.mode
              ? W.gate.name.toUpperCase() + " · " + W.left.toFixed(1) + "s"
              : "GATE CLOSING · CLEAR THE TOW";
      (e.hidden = !1), e.textContent !== t && (e.textContent = t);
    }
    if ("run" === fe.phase && ("working" === G?.mode || "carry" === I?.mode || "landed" === I?.mode)) {
      const e = o("slingStatus"),
        t =
          "working" === G?.mode
            ? "TIMBER SLOWED · " + Math.ceil(G.left) + "s"
            : "carry" === I.mode
              ? I.left > 0
                ? "HIGHLINE · " + Math.ceil(I.left) + "s TO " + I.to.toUpperCase()
                : "HIGHLINE · CLEAR THE FAR RING"
              : I.tailFar
                ? "HIGHLINE · BRING THE TAIL CLEAR"
                : "RECOVER " + I.kind.toUpperCase() + " · " + I.to.toUpperCase();
      (e.hidden = !1), e.textContent !== t && (e.textContent = t);
    }
    if ("set" === q?.mode && "run" === fe.phase) {
      const e = o("slingStatus"),
        t = q.taut
          ? "DROGUE · LINE TAUT · BRAKE TO RECOVER"
          : "DROGUE · " + Math.ceil(q.left) + "s · BRAKE TO RECOVER";
      (e.hidden = !1), e.textContent !== t && (e.textContent = t);
    }
    (o("timer").textContent = a),
      o("timer").classList.toggle("warning", n <= 10),
      (o("load").textContent = fe.cargo.length + "/" + e.towLimit(fe)),
      renderTowValue(),
      (o("shiftMeter").hidden = !fe.map.expedition),
      fe.map.expedition && (o("shiftPaid").textContent = "$" + fe.deposited),
      (function () {
        const e = be?.s === fe && "run" === fe.phase && fe.t < be.until,
          t = e && be.damage,
          n = o("hullLabel"),
          a = o("towLabel"),
          r = e ? ("tow" === be.source ? "TOW HIT" : "HIT") : "HULL",
          i = t ? "DENT −$" + t : "TOW VALUE";
        n.textContent !== r && (n.textContent = r),
          a.textContent !== i && (a.textContent = i),
          n.toggleAttribute("data-impact", !!e),
          a.toggleAttribute("data-impact", !!t);
      })(),
      (o("hull").textContent = "◆".repeat(fe.hull) + "◇".repeat(3 - fe.hull)),
      o("hull").setAttribute("aria-label", fe.hull + " hull remaining");
    const Y = e.dockCall(fe);
    updateFirstWatch(Y);
    const j = (Y.ready || Y.blocked) && at.textContent !== Y.label,
      V = !Y.ready && null === rt;
    at.disabled !== V && (at.disabled = V), at.textContent !== Y.label && (at.textContent = Y.label);
    const Z = Y.ready && !fe.map.expedition ? Y.detail + " Banking ends this voyage." : Y.detail,
      J = Y.ready ? Y.label + ". " + Z : Z;
    at.getAttribute("aria-label") !== J && at.setAttribute("aria-label", J),
      j ? _e(Z, 3, !0) : !me || Y.ready || Y.blocked || "run" !== fe.phase || _e(Y.detail, 2),
      xt(),
      "run" === fe.phase && ve > ge && (o("chartNotice").hidden = !0);
  }
  let ft = -1 / 0;
  function ut() {
    if ("run" !== fe.phase || Oe.open) return;
    if (fe.flights?.some((e) => e.check)) return void (e.slipGuy(fe, "hand") && (ct(), ht()));
    const t = e.deckGuide(fe);
    if (t) {
      if (performance.now() - ft < 340) return;
      return void (e.workDeck(fe) ? ((ft = performance.now()), ct(), ht()) : _e(t.detail, 2.4));
    }
    if (!fe.map.sling || !e.castOff) return;
    const o = e.castGuide?.(fe);
    !o || o.ready
      ? e.castOff(fe) && (ct(), ht(), R(320, 0.14))
      : _e(o.detail || "Swing the freight first.", 2.8);
  }
  let pt = null,
    yt = -1 / 0;
  function gt() {
    return "run" === fe.phase && !Oe.open && !Pe.disabled && !Pe.hidden;
  }
  Pe?.addEventListener("pointerdown", (e) => {
    "touch" === e.pointerType &&
      !e.isPrimary &&
      0 === e.button &&
      null === pt &&
      gt() &&
      ((pt = e.pointerId), (yt = -1 / 0));
  }),
    window.addEventListener(
      "pointerup",
      (e) => {
        if (e.pointerId !== pt) return;
        (pt = null), (yt = performance.now());
        const t = Pe.getBoundingClientRect();
        !gt() ||
          e.clientX < t.left ||
          e.clientX >= t.right ||
          e.clientY < t.top ||
          e.clientY >= t.bottom ||
          ut();
      },
      !0,
    ),
    window.addEventListener(
      "pointercancel",
      (e) => {
        e.pointerId === pt && (pt = null);
      },
      !0,
    ),
    Pe?.addEventListener("click", (e) => {
      (e.detail > 0 && performance.now() - yt < 400) || ut();
    });
  const mt = {
      ...OW_SURVEY,
      brine: [
        [
          "Pan Road",
          831,
          454,
          "The marked oval dries at low water. One or two pieces cross freely; a longer line drags until its last piece clears the pan or high water returns.",
        ],
        [
          "Deep Leat",
          817,
          187,
          "The channel north of the salt pan keeps its depth. Take a full line around the pan without waiting, then bank it at Salt Steps.",
        ],
      ],
      needle: [
        [
          "Mending Yard",
          401,
          565,
          "The yard sits west of both training walls. Small local loads can return without crossing them.",
        ],
        [
          "The Foundry",
          1277,
          294,
          "The inner and outer gaps sit at different latitudes. A long line can snag the second wall even after the tug clears it. The south end leaves more room.",
        ],
      ],
      cable: [
        [
          "Buoy line",
          438,
          558,
          "The first crate and sack sit in open water near Spool Quay. Short hauls leave time to sail again.",
        ],
        [
          "Cut Ends",
          1486,
          500,
          "West of the outer shoals, drums and motors pay more. Leave time for the long tow back to Spool Quay.",
        ],
      ],
      lantern: [
        [
          "Lower reach",
          467,
          946,
          "Small stores lie south of the island chain, on the same side as Wick Landing.",
        ],
        [
          "Bell Water",
          824,
          207,
          "The priciest freight is north of the islands. The narrow cut is short; the eastern passage is wider. Both lead back to Wick Landing.",
        ],
      ],
      boom: [
        [
          "Shore Lane",
          415,
          671,
          "Loose freight stays still during a voyage. Short runs near Sawpit Slip leave room for another trip.",
        ],
        [
          "Upper Boom",
          1210,
          322,
          "The outer timber circles the mill island. Its dotted orbit shows where it can be, not where to aim. Return to Sawpit Slip to sell.",
        ],
      ],
    },
    kt = o("surveyDialog"),
    bt = o("surveyChart");
  function xt() {
    (o("record").textContent =
      "$" + (e.portBest ? e.portBest(L, fe.map.id) : "gale" === fe.map.id ? L.best : L.reachBest)),
      (o("purse").textContent = "$" + L.purse);
  }
  function wt() {
    if (
      ((o("recordLabel").textContent =
        "gale" === s.id ? "DOCK RECORD" : "cutwater" === s.id ? "REACH RECORD" : "HARBOUR RECORD"),
      (o("portName").textContent = s.docks[0].name.toUpperCase() + " · " + s.name.toUpperCase()),
      (o("harbourPicker").hidden = !1),
      e.canSailPort && Re.options)
    )
      for (const t of Re.options) {
        if (!e.MAPS[t.value]) {
          (t.hidden = !0), (t.disabled = !0);
          continue;
        }
        const o = e.canSailPort(L, t.value);
        (t.hidden = !1),
          (t.disabled = !o),
          (t.textContent =
            e.MAPS[t.value].name +
            (o
              ? ""
              : "brine" === t.value
                ? " · $150 in Cable or Boomtown"
                : "needle" === t.value
                  ? " · $250 Boomtown shift"
                  : "lantern" === t.value
                    ? " · $300 Cable shift"
                    : OW_HINT[t.value] || " · Locked"));
      }
    fe.map.expedition ? (document.body.dataset.shift = "true") : delete document.body.dataset.shift,
      fe.map.sling ? (document.body.dataset.sling = "true") : delete document.body.dataset.sling,
      (Re.value = L.port);
  }
  function St() {
    (o("brief").open = !1),
      (o("markSlip").hidden = !0),
      (o("mapUnlockNotice").hidden = !0),
      v(!1),
      (fe = he()),
      (qe = null),
      (De.hidden = !0),
      (ke = !1),
      (ge = 0),
      (be = null),
      (o("impactStatus").textContent = ""),
      Pt(),
      fe.map.id !== s.id ? xe() : (s = fe.map),
      delete document.body.dataset.voyage;
    for (const [e, t] of Object.entries(ze)) o(e).textContent = t;
    s.sling &&
      ((o("sheetKicker").textContent = s.name.toUpperCase() + " · SLING CONTRACT"),
      (o("sheetCopy").textContent =
        s.summary ||
        "Ordinary salvage banks as usual. Swing marked freight toward its receiver and press Cast to send it in. Bank the ticket from the receiving dock.")),
      s.expedition &&
        ((o("sheetKicker").textContent = s.name.toUpperCase() + " · 90-SECOND SHIFT"),
        (o("sheetTitle").textContent = s.name),
        (o("launch").textContent = "Start shift"),
        (o("sheetCopy").textContent = s.summary),
        (o("status").textContent = "90 seconds · hits dent cargo · cash out your tow if leaving early")),
      "cutwater" === s.id &&
        ((o("sheetKicker").textContent = "CUTWATER REACH · SALVAGE SERVICE"),
        (o("sheetCopy").textContent =
          "Either dock buys all salvage. Bring a fuel drum to Ferry Slip for an extra $" +
          e.FERRY_FUEL +
          " per tow.")),
      (o("runCredit").textContent = "");
    const t = s.eddies
      ? "90 seconds · one home slip · timber counts as crated freight. Arrows show the current, not a route you have to follow."
      : s.expedition
        ? "Unload at home, then go out again. " +
          e.towLimit(fe) +
          " tow slots. " +
          ("gaslight" === s.id
            ? "Use the lamp beams to spot cargo. The chart keeps track of the rocks and Lamp Quay."
            : "Gold diamonds on the chart mark $100+ freight.")
        : s.sling
          ? s.sling.freight + " ticket · $" + s.sling.price + ". Return to either dock to collect."
          : "cutwater" === s.id
            ? Je() +
              (e.MAPS.slingwater
                ? e.canSailPort(L, "slingwater")
                  ? " Slingwater Mill is open."
                  : " Bank any tow here to unlock Slingwater Mill."
                : "")
            : "";
    (o("contractNote").textContent = t),
      (o("contractNote").hidden = !t),
      (o("chartNotice").hidden = !0),
      (o("sheet").hidden = !1),
      wt(),
      ht(),
      de(fe, ve);
  }
  function Ct(e, t) {
    o("thumb").style.transform =
      "translate(-50%,-50%) translate(" + Math.round(e) + "px," + Math.round(t) + "px)";
  }
  function vt() {
    Ct(0, 0);
  }
  function Mt(e, t, o) {
    e.addEventListener("pointerdown", (n) => {
      "run" !== fe.phase ||
        pe ||
        (n.preventDefault(), (pe = { mode: t, id: n.pointerId, ...o(n) }), e.setPointerCapture(n.pointerId));
    }),
      e.addEventListener("pointermove", (e) => {
        pe?.id === e.pointerId && pe.mode === t && (e.preventDefault(), Object.assign(pe, o(e)));
      });
    for (const o of ["pointerup", "pointercancel", "lostpointercapture"])
      e.addEventListener(o, (e) => {
        pe?.id === e.pointerId && pe.mode === t && ((pe = null), vt());
      });
  }
  bt.addEventListener("click", function () {
    if ("run" === fe.phase || !s.expedition || !mt[s.id] || kt.open) return;
    const t = mt[s.id],
      n = o("surveyMap"),
      a = (e, t, o = n) => {
        const a = document.createElementNS("http://www.w3.org/2000/svg", e);
        for (const [e, o] of Object.entries(t)) a.setAttribute(e, o);
        return o.append(a), a;
      };
    n.replaceChildren(),
      n.setAttribute("viewBox", "0 0 " + s.w + " " + s.h),
      n.setAttribute(
        "aria-label",
        "gaslight" === s.id
          ? s.name + " survey. Lamp Quay is marked; freight locations are not charted."
          : s.name + " survey with " + s.docks[0].name + " at the west and two freight grounds.",
      ),
      (o("surveyTitle").textContent = s.name),
      (o("surveyLegend").textContent =
        "gaslight" === s.id
          ? "□ Home quay · Freight locations not charted"
          : "□ Home quay · ● Freight · ◆ $100+ freight"),
      (o("surveyHome").textContent =
        "gaslight" === s.id
          ? "Freight is hidden on the chart. Find it by the sweep of the lamps. Unload at Lamp Quay."
          : "Salvage shown for your next voyage. Unload at " + s.docks[0].name + ".");
    for (let e = 0; e < s.w; e += 160)
      a("path", { d: "M" + e + " 0v" + s.h, stroke: "#63827a", "stroke-width": 1.8 });
    for (let e = 0; e < s.h; e += 160)
      a("path", { d: "M0 " + e + "h" + s.w, stroke: "#63827a", "stroke-width": 1.8 });
    for (const [e, t, o] of s.rocks)
      a("circle", { cx: e, cy: t, r: o, fill: "#dbc49a", stroke: "#384946", "stroke-width": 4 });
    if (s.pan) {
      const e = s.pan;
      a("ellipse", {
        cx: e.x,
        cy: e.y,
        rx: e.rx,
        ry: e.ry,
        fill: "#9fab7133",
        stroke: "#e7d2a2",
        "stroke-width": 5,
        "stroke-dasharray": "18 10",
      });
    }
    for (const t of e.sluiceMarks(fe)) {
      a("path", {
        d: "M" + (t.x - t.lever) + " " + t.y + "h" + 2 * t.lever,
        stroke: "#ffda77",
        "stroke-width": 12,
      });
      for (const e of [-1, 1])
        a("circle", {
          cx: t.x + e * t.lever,
          cy: t.y,
          r: 16,
          fill: "#416561",
          stroke: "#ffda77",
          "stroke-width": 5,
        });
    }
    e.sluiceMarks(fe).length &&
      (o("surveyHome").textContent += " Gold bars: two gated cuts. Stop in a wheel ring to wind them.");
    for (const e of s.eddies || [])
      a("ellipse", {
        cx: e.x,
        cy: e.y,
        rx: e.rx,
        ry: e.ry,
        fill: "none",
        stroke: "#f8e8bd",
        "stroke-width": 6,
        "stroke-dasharray": "12 13",
      });
    const r = he().map,
      i = new Set((r.eddies || []).map((e) => e.id));
    "gaslight" !== s.id &&
      r.salvage.forEach(([e, t, o], n) => {
        i.has(n) ||
          (o >= 100
            ? a("path", {
                d: "M" + e + " " + (t - 14) + "l14 14 -14 14 -14 -14z",
                fill: "#f7ca65",
                stroke: "#2c3934",
                "stroke-width": 4,
              })
            : a("circle", { cx: e, cy: t, r: 8, fill: "#efeacd", stroke: "#2c3934", "stroke-width": 3 }));
      });
    const l = s.docks[0];
    a("rect", {
      x: l.x - 16,
      y: l.y - 16,
      width: 32,
      height: 32,
      fill: "#fff8d9",
      stroke: "#173a37",
      "stroke-width": 6,
    });
    const d = a("circle", {
        r: 65,
        fill: "none",
        stroke: "#fff9d5",
        "stroke-width": 5,
        "stroke-dasharray": "17 9",
      }),
      c = a("g", {});
    a("circle", { cx: 0, cy: 0, r: 27, fill: "#243f3c", stroke: "#fbdfaf", "stroke-width": 4 }, c);
    const h = a(
      "text",
      {
        x: 0,
        y: 2,
        "text-anchor": "middle",
        "dominant-baseline": "middle",
        "font-size": 32,
        "font-family": "monospace",
        "font-weight": "bold",
        fill: "#fff4d0",
      },
      c,
    );
    function f(e) {
      const [, n, a, r] = t[e];
      d.setAttribute("cx", n),
        d.setAttribute("cy", a),
        c.setAttribute("transform", "translate(" + (n + 51) + " " + (a - 46) + ")"),
        (h.textContent = String(e + 1)),
        (o("surveyNote").textContent = r),
        [...o("surveyTabs").children].forEach((t, o) => t.setAttribute("aria-pressed", String(o === e)));
    }
    [...o("surveyTabs").children].forEach((e, o) => {
      (e.textContent = o + 1 + ". " + t[o][0]), (e.onclick = () => f(o));
    }),
      f(0),
      kt.showModal(),
      o("surveyClose").focus({ preventScroll: !0 });
  }),
    o("surveyClose").addEventListener("click", () => kt.close()),
    kt.addEventListener("close", () => bt.focus({ preventScroll: !0 })),
    o("backHarbour").addEventListener("click", () => {
      "over" === fe.phase && (St(), o("launch").focus({ preventScroll: !0 }));
    }),
    Re.addEventListener("change", () => {
      if ("run" === fe.phase || Me.open || Te.open) return;
      const t = Re.value;
      if (!towSave.canChange()) {
        Re.value = L.port;
        return;
      }
      (e.canSailPort ? e.canSailPort(L, t) : ["gale", "cutwater"].includes(t)) &&
        t !== L.port &&
        ((L.port = t), B(), St());
    }),
    Mt(n, "chart", function (e) {
      const t = n.getBoundingClientRect();
      return { x: ((e.clientX - t.left) * l) / t.width, y: ((e.clientY - t.top) * d) / t.height };
    }),
    Mt(o("stick"), "stick", function (e) {
      const t = o("stick").getBoundingClientRect(),
        n = e.clientX - t.left - t.width / 2,
        a = e.clientY - t.top - t.height / 2,
        r = Math.hypot(n, a),
        i = r > 0 ? Math.min(1, 30 / r) : 1;
      return Ct(n * i, a * i), { x: (n * i) / 30, y: (a * i) / 30 };
    }),
    o("brake").addEventListener("pointerdown", (e) => {
      e.preventDefault(), (ye = !0), o("brake").setPointerCapture(e.pointerId);
    });
  for (const e of ["pointerup", "pointercancel", "lostpointercapture"])
    o("brake").addEventListener(e, () => {
      ye = !1;
    });
  o("brake").addEventListener("keydown", (e) => {
    "Enter" === e.key && (ye = !0);
  }),
    o("brake").addEventListener("keyup", (e) => {
      "Enter" === e.key && (ye = !1);
    }),
    o("launch").addEventListener("click", ot);
  const Lt = o("full");
  function Tt() {
    (o("sound").textContent = L.sound ? "Sound on" : "Sound off"),
      o("sound").setAttribute("aria-label", L.sound ? "Turn sound off" : "Turn sound on");
  }
  document.fullscreenEnabled || (Lt.hidden = !0),
    Lt.addEventListener("click", () => {
      document.fullscreenElement
        ? document.exitFullscreen().catch(() => {})
        : document.documentElement.requestFullscreen().catch(() => {});
    }),
    document.addEventListener("fullscreenchange", () => {
      Lt.textContent = document.fullscreenElement ? "Window" : "Full screen";
    }),
    at.addEventListener("pointerdown", (t) => {
      null === rt &&
        (t.isPrimary || "touch" === t.pointerType) &&
        0 === t.button &&
        e.canBank(fe) &&
        ((rt = t.pointerId), (it = -1 / 0));
    }),
    window.addEventListener(
      "pointerup",
      (e) => {
        if (e.pointerId !== rt) return;
        rt = null;
        const t = at.getBoundingClientRect();
        e.clientX < t.left ||
          e.clientX >= t.right ||
          e.clientY < t.top ||
          e.clientY >= t.bottom ||
          ((it = performance.now()), st());
      },
      !0,
    ),
    window.addEventListener(
      "pointercancel",
      (e) => {
        e.pointerId === rt && (rt = null);
      },
      !0,
    ),
    at.addEventListener(
      "touchend",
      (e) => {
        "bank" === fe.reason && e.cancelable && e.preventDefault();
      },
      { passive: !1 },
    ),
    at.addEventListener("click", (e) => {
      (e.detail > 0 && performance.now() - it < 400) || st();
    }),
    o("sound").addEventListener("click", function () {
      if (!towSave.canChange()) return;
      (L.sound = !L.sound), B(), Tt(), L.sound && R(320, 0.2, !0);
    });
  const Et = window.TowlineSkillTree?.create({
    mount: document.body,
    getRows: () => e.skillBoard(L),
    getBalance: () => L.purse,
    getHarbourBest: (t) => e.portBest(L, t),
    buy: (t) => "run" !== fe.phase && towSave.canChange() && e.buySkill(L, t),
    paths: e.PATHS,
    getPath: () => L.skillPath,
    choosePath: (t) => Te.open && "run" !== fe.phase && towSave.canChange() && e.fitPath(L, t),
    onChange: () => {
      B(), "ready" === fe.phase && St(), xt(), Bt();
    },
  });
  if (Et) {
    const e = o("openSkills");
    (e.hidden = !1),
      e.addEventListener("click", () => {
        Te.open && "run" !== fe.phase && Et.open(e);
      });
  }
  function Bt(t = "") {
    !(function () {
      const t = o("marksList");
      t.replaceChildren();
      let n = 0;
      for (const { id: o, name: a, goal: r, rule: i } of e.MARKS) {
        const e = L.marks?.[o] || 0,
          s = e >= r;
        s && n++;
        const l = document.createElement("li"),
          d = document.createElement("strong"),
          c = document.createElement("small"),
          h = document.createElement("p");
        (d.textContent = a),
          (c.textContent = s ? "Stamped" : e + " / " + r),
          (h.textContent = i),
          (l.dataset.earned = String(s)),
          l.append(d, c, h),
          t.append(l);
      }
      o("marksSummary").textContent = "Achievements · " + n + " / " + e.MARKS.length;
    })(),
      (o("shedStatus").textContent =
        t +
        "Purse: $" +
        L.purse +
        " · Gear: " +
        e.KIT[L.equipped].name +
        " · Path: " +
        (L.skillPath || "Shared Basics")),
      (o("contractSummary").textContent = "Gale Point contracts · " + L.contracts.length + "/2"),
      (function () {
        if (Et) return void (o("skillBook").hidden = !0);
        const t = o("skillBook"),
          n = o("skillRows");
        if (!t || !n || !e.skillBoard) return;
        t.hidden = !1;
        const a = e.skillBoard(L),
          r = Array.isArray(a) ? a : a.rows || [],
          i = (e, t = "") => {
            const o = document.createElement(e);
            return (o.textContent = t), o;
          },
          s = [];
        let l = "";
        const d = (e, t, o, a, r, s = !1) => {
            const l = i("button", t);
            (l.type = "button"),
              (l.disabled = s),
              l.setAttribute("aria-label", o),
              a && l.setAttribute("data-skill", a),
              l.addEventListener("click", () => {
                if (!Te.open || "run" === fe.phase) return;
                if (!towSave.canChange()) return;
                const e = r();
                e &&
                  (B(),
                  xt(),
                  Bt(e),
                  a && n.querySelector?.('[data-skill="' + a + '"]:not(:disabled)')?.focus());
              }),
              e.append(l);
          },
          c = r.filter((e) => e.active).length;
        o("skillSummary").textContent = "Skill tree · " + c + " active";
        for (const t of r) {
          if (t.branch !== l) {
            const e = i("li", t.branch);
            (e.className = "skill-branch"), s.push(e), (l = t.branch);
          }
          const o = i("li"),
            n = i("div"),
            a = i("div");
          (a.className = "skill-actions"), (o.dataset.ranked = String(t.rank > 0));
          const r = i("h3", t.name),
            c = i(
              "span",
              "Rank " + t.rank + "/" + t.maxRank + (t.active ? " · Active" : t.reserve ? " · In reserve" : ""),
            );
          (c.className = "rank-meter"), r.append(c), n.append(r);
          const h = [t.nextEffect || t.currentEffect, t.lockedReason].filter(Boolean).join(" ");
          if ((h && n.append(i("p", h)), null !== t.nextPrice && void 0 !== t.nextPrice)) {
            const o = t.lockedReason
              ? "Locked"
              : t.canBuy
                ? (t.rank ? "Rank up · $" : "Train · $") + t.nextPrice
                : "Need $" + Math.max(0, t.nextPrice - L.purse);
            d(
              a,
              o,
              t.name + " rank " + (t.rank + 1) + ": " + o,
              t.id,
              () => (e.buySkill(L, t.id) ? "Trained " + t.name + ". " : ""),
              !t.canBuy,
            );
          }
          o.append(n, a), s.push(o);
        }
        n.replaceChildren(...s);
      })(),
      (o("bellJob").textContent = L.contracts.includes("bells") ? "Complete" : "Open"),
      (o("motorJob").textContent = L.contracts.includes("motors") ? "Complete" : "Open");
    for (const t of Be) {
      const o = t.dataset.kit,
        n = e.KIT[o],
        a = L.equipped === o,
        r = "stock" === o || L.owned.includes(o),
        i = r ? 0 : Math.max(0, n.price - L.purse),
        s = a ? "Fitted" : r ? "Fit" : i ? "Need $" + i + " more" : "Buy & fit";
      (t.textContent = s),
        t.setAttribute("aria-label", n.name + ": " + s + (r || i ? "" : " for $" + n.price)),
        t.setAttribute("aria-disabled", String(a || i > 0));
    }
  }
  Ee.addEventListener("click", () => {
    "run" === fe.phase || Te.open || Me.open || (Bt(), Te.showModal(), o("closeShed").focus());
  }),
    o("closeShed").addEventListener("click", () => Te.close());
  for (const t of Be)
    t.addEventListener("click", () => {
      if (!Te.open || "run" === fe.phase) return;
      if (!towSave.canChange()) return;
      const o = t.dataset.kit,
        n = "stock" !== o && !L.owned.includes(o);
      e.outfit(L, o) && (B(), xt(), Bt(n ? "Bought and fitted for $" + e.KIT[o].price + ". " : ""));
    });
  function Rt(e) {
    (o("settingsTitle").textContent = e ? "Are you sure?" : "Settings"),
      (o("settingsCopy").textContent = e
        ? "This erases your purse, equipment, skills, records, achievements, and harbour contracts. You can’t undo it. Your sound setting stays the same."
        : "Replay First Watch at Gale Point without resetting your progress."),
      (o("settingsActions").hidden = e),
      (o("restartActions").hidden = !e);
  }
  Te.addEventListener("close", () => Ee.focus({ preventScroll: !0 })),
    Le.addEventListener("click", () => {
      "run" === fe.phase ||
        Me.open ||
        Te.open ||
        (Rt(!1), (Me.returnValue = ""), Me.showModal(), o("closeSettings").focus());
    }),
    o("closeSettings").addEventListener("click", () => Me.close("cancel")),
    o("requestRestart").addEventListener("click", () => {
      Rt(!0), o("cancelRestart").focus();
    }),
    o("cancelRestart").addEventListener("click", () => Me.close("cancel")),
    Me.addEventListener("cancel", (e) => {
      e.preventDefault(), Me.close("cancel");
    });
  for (const e of [Me, Te])
    e.addEventListener("click", (t) => {
      if (t.target !== e) return;
      const { left: o, right: n, top: a, bottom: r } = e.getBoundingClientRect();
      (t.clientX < o || t.clientX > n || t.clientY < a || t.clientY > r) && e.close("cancel");
    });
  function Pt() {
    ue.clear(), (pe = null), (ye = !1), (rt = null), (pt = null), (Se = 0), (we = performance.now()), vt();
  }
  function At() {
    "run" === fe.phase ? He() : Pt();
  }
  o("confirmRestart").addEventListener("click", () => {
    if (Me.open && !o("restartActions").hidden && "run" !== fe.phase) {
      if (!towSave.canChange()) return;
      w = !1;
      (L = e.restartProgress(L)), B(true), St(), Me.close("restart");
    }
  }),
    Me.addEventListener("close", () => {
      ("restart" === Me.returnValue ? o("launch") : Le).focus({ preventScroll: !0 });
    }),
    window.addEventListener("keydown", (t) => {
      if (bankLandingUntil) {
        if (
          (t.code === "Escape" || t.code === "KeyR" || t.code === "Enter") &&
          !(t.altKey || t.metaKey || t.ctrlKey || t.shiftKey)
        ) {
          t.preventDefault();
          if (!t.repeat) showVoyageReceipt();
        }
        return;
      }
      if (Oe.open)
        "KeyP" !== t.code ||
          t.altKey ||
          t.metaKey ||
          t.ctrlKey ||
          (t.preventDefault(), t.repeat || (o("watchExitPanel").hidden ? $e() : Ie(!1)));
      else {
        if (
          !(
            "run" !== fe.phase ||
            ("Escape" !== t.code && "KeyP" !== t.code) ||
            t.altKey ||
            t.metaKey ||
            t.ctrlKey
          )
        )
          return t.preventDefault(), void (t.repeat || He());
        if (
          !(
            kt.open ||
            Me.open ||
            Te.open ||
            Ae.open ||
            t.altKey ||
            t.metaKey ||
            t.ctrlKey ||
            t.target.closest?.("select,input,textarea,summary,[contenteditable]")
          )
        ) {
          if ("KeyL" === t.code && "run" === fe.phase) {
            const o = e.packetGuide(fe);
            return void (
              o &&
              ("call" === o.mode || "meet" === o.mode || o.ready) &&
              (t.preventDefault(), !t.repeat && e.requestYard(fe, "pilotLadder") && (ct(), ht()))
            );
          }
          if (
            Qe.includes(t.code) &&
            !(
              ("Enter" === t.code &&
                t.target.closest?.("button,a") &&
                t.target !== o("launch") &&
                t.target !== o("bank")) ||
              ("Space" === t.code && t.target.closest?.("a,button") && document.activeElement !== o("brake"))
            )
          )
            if ((t.preventDefault(), "Enter" !== t.code)) {
              if ("KeyE" !== t.code)
                "KeyR" !== t.code ? t.repeat || ue.add(t.code) : "over" !== fe.phase || t.repeat || ot();
              else if (!t.repeat && "run" === fe.phase) {
                const t = e.dockCall(fe);
                t.ready || t.blocked || (!fe.map.sling && !fe.flights?.some((e) => e.check) && !e.deckGuide(fe))
                  ? st()
                  : ut();
              }
            } else t.repeat || ("run" === fe.phase ? st() : ot());
        }
      }
    }),
    window.addEventListener("keyup", (e) => ue.delete(e.code)),
    window.addEventListener("blur", At),
    document.addEventListener("visibilitychange", () => {
      document.hidden ? At() : Pt();
    }),
    xe(),
    Tt(),
    St(),
    requestAnimationFrame(function t(o) {
      if (((ve = o / 1e3), !document.hidden && !Oe.open)) {
        for (Se += Math.min(0.09, Math.max(0, (o - we) / 1e3)); Se >= 1 / 60; )
          (S && !M()) || e.step(fe, 1 / 60, Xe()), (Se -= 1 / 60);
        "run" === fe.phase && Ue(), ct();
        // Keep one primed chart beneath the title. Only skip the obscured draw;
        // never pause input, simulation, the HUD, or the receipt clock.
        if (needsChartFrame || titleMenu?.hidden !== false || fe.phase !== "ready") de(fe, ve);
        paintVoyageFinish(ve), ve >= Ce && (ht(), (Ce = ve + 0.075));
      }
      (we = o), requestAnimationFrame(t);
    });
})();
