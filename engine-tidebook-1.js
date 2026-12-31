!(function (e) {
  "use strict";
  /* Towline harbour simulation. The Open Waters charts include sharks.
   * These ten charts include five 60-second single voyages
   * (Kelpwater Cove, Coral Shallows, Petal Strait, Serpent Run, Wreckers' Maze) and five 90-second
   * salvage shifts (Ember Bay, Gaslight Basin, Aurora Fjord, Glacier Teeth, Cinder Labyrinth). Each single voyage keeps its own record in
   * progress.harbourBest; shifts use surveyBest like the other shifts. Unlocks chain from
   * the first harbour of each kind, which is open from the start.
   */
  const OW_DATA = {
      bellmouth: {
        id: "bellmouth",
        name: "Bellmouth Cay",
        w: 1570,
        h: 940,
        round: 90,
        expedition: true,
        water: "#275962",
        spawn: { x: 132, y: 470, a: 0 },
        docks: [
          { id: "bellpier", name: "Bell Pier", x: 105, y: 470, r: 58, side: "west", plate: ["BELL", "PIER"] },
        ],
        summary:
          "A broken ring of pale reef guards four valuable pieces. The west notch is fast if you line up carefully; the east mouth gives a long tow room to turn. Unload at Bell Pier before the tide turns.",
        labels: [
          ["WEST NOTCH", 586, 392],
          ["THE RING", 973, 399],
          ["EAST MOUTH", 1394, 330],
        ],
        buoys: [
          [360, 533],
          [461, 483],
          [624, 497],
          [711, 437],
          [1351, 395],
          [1351, 558],
        ],
        rocks: [
          [1239, 617, 57],
          [1168, 672, 55],
          [1079, 708, 50],
          [980, 720, 53],
          [881, 708, 57],
          [792, 672, 55],
          [721, 617, 50],
          [676, 547, 53],
          [676, 393, 55],
          [721, 323, 50],
          [792, 268, 53],
          [881, 232, 57],
          [980, 220, 55],
          [1079, 232, 50],
          [1168, 268, 53],
          [1239, 323, 57],
          [205, 235, 56],
          [242, 299, 47],
          [286, 230, 54],
          [421, 746, 63],
          [363, 712, 40],
          [507, 160, 48],
          [531, 201, 34],
          [1388, 789, 53],
          [1430, 742, 47],
          [1447, 137, 51],
        ],
        salvage: [
          [268, 470, 25, "crate"],
          [366, 381, 39, "sack"],
          [490, 598, 48, "drum"],
          [529, 336, 52, "bell"],
          [1072, 361, 146, "motor"],
          [940, 575, 157, "bell"],
          [1192, 473, 195, "drum"],
          [835, 411, 136, "motor"],
          [650, 819, 56, "sack"],
          [925, 84, 84, "crate"],
          [1372, 238, 81, "bell"],
          [256, 773, 49, "crate"],
          [1411, 626, 75, "sack"],
          [1077, 831, 69, "motor"],
        ],
        core: [4, 5, 6, 7],
        coreArea: { x: 980, y: 470, rx: 320, ry: 250 },
      },
      kelp: {
        id: "kelp",
        name: "Kelpwater Cove",
        w: 940,
        h: 660,
        water: "#1f4a4a",
        spawn: { x: 136, y: 470, a: -0.3 },
        summary:
          "A sheltered cove ringed by mossy stones. The cheap freight drifts outside the ring; the heavy lots sit in the still water inside it. Slip through the gaps, and bank both brass bells for a bonus.",
        labels: [
          ["THE RING", 520, 168],
          ["KELP BEDS", 760, 560],
          ["SLACK WATER", 520, 330],
        ],
        buoys: [
          [300, 424],
          [300, 250],
          [655, 470],
        ],
        docks: [
          { id: "kelpslip", name: "Kelp Slip", x: 112, y: 470, r: 58, side: "west", plate: ["KELP", "SLIP"] },
        ],
        rocks: [
          [400, 210, 40],
          [465, 190, 34],
          [575, 186, 36],
          [640, 212, 42],
          [700, 268, 36],
          [720, 345, 40],
          [698, 425, 34],
          [430, 455, 38],
          [380, 395, 34],
          [366, 300, 30],
          [140, 140, 44],
          [210, 108, 32],
          [840, 120, 46],
          [880, 200, 30],
          [860, 600, 40],
          [250, 610, 36],
        ],
        salvage: [
          [230, 360, 22, "crate"],
          [255, 540, 28, "sack"],
          [470, 580, 34, "drum"],
          [800, 470, 40, "crate"],
          [770, 230, 46, "sack"],
          [520, 110, 44, "motor"],
          [480, 300, 58, "motor"],
          [580, 380, 52, "bell"],
          [560, 270, 61, "bell"],
          [640, 330, 66, "motor"],
          [320, 140, 30, "crate"],
        ],
      },
      coral: {
        id: "coral",
        name: "Coral Shallows",
        w: 1040,
        h: 680,
        water: "#1d6a6c",
        spawn: { x: 918, y: 330, a: 3.14 },
        summary:
          "A barrier reef cuts the shallows in two. Cheap freight floats on the quay side; the valuable lots sit in the lagoon behind the reef, packed between coral heads. Only two narrow passes cross the reef, so bring a short line through them.",
        labels: [
          ["THE LAGOON", 330, 40],
          ["BARRIER REEF", 690, 640],
          ["NORTH PASS", 680, 155],
          ["SOUTH PASS", 680, 490],
        ],
        buoys: [
          [660, 100],
          [660, 210],
          [660, 425],
          [660, 555],
        ],
        docks: [
          { id: "reef", name: "Reef Quay", x: 940, y: 330, r: 60, side: "east", plate: ["REEF", "QUAY"] },
        ],
        rocks: [
          [598, 20, 21],
          [597, 52, 22],
          [596, 84, 22],
          [597, 244, 20],
          [598, 276, 24],
          [596, 308, 20],
          [601, 340, 22],
          [601, 372, 25],
          [599, 404, 23],
          [601, 564, 20],
          [597, 596, 22],
          [602, 628, 24],
          [603, 660, 24],
          [114, 89, 17],
          [238, 89, 19],
          [347, 89, 21],
          [471, 89, 17],
          [177, 213, 19],
          [286, 213, 21],
          [410, 213, 17],
          [519, 213, 19],
          [126, 322, 21],
          [235, 322, 17],
          [344, 322, 19],
          [468, 322, 21],
          [174, 446, 17],
          [298, 446, 19],
          [407, 446, 21],
          [516, 446, 17],
          [123, 555, 19],
          [232, 555, 21],
          [356, 555, 17],
          [465, 555, 19],
          [740, 210, 24],
          [760, 470, 22],
          [860, 110, 26],
          [850, 570, 28],
          [690, 330, 18],
        ],
        salvage: [
          [800, 240, 20, "crate"],
          [800, 430, 24, "sack"],
          [700, 600, 30, "drum"],
          [720, 70, 30, "crate"],
          [177, 152, 58, "motor"],
          [292, 267, 52, "bell"],
          [407, 152, 64, "drum"],
          [177, 382, 60, "crate"],
          [407, 382, 66, "motor"],
          [292, 497, 56, "bell"],
          [500, 600, 48, "sack"],
          [60, 630, 70, "motor"],
        ],
      },
      petal: {
        id: "petal",
        name: "Petal Strait",
        w: 1220,
        h: 640,
        water: "#2a5554",
        spawn: { x: 136, y: 330, a: -0.05 },
        summary:
          "Blossom drifts down a strait full of teeth. A chain of islets splits it into two channels, and spurs of rock reach into both from the shore and the islets, so every channel is a slalom. There is a quay at each end: bank at whichever is closer.",
        labels: [
          ["NORTH CHANNEL", 610, 40],
          ["SOUTH CHANNEL", 610, 605],
          ["THE STEPPING STONES", 610, 380],
        ],
        buoys: [
          [360, 230],
          [360, 430],
          [905, 245],
          [860, 430],
        ],
        docks: [
          {
            id: "orchard",
            name: "Orchard Steps",
            x: 112,
            y: 330,
            r: 58,
            side: "west",
            plate: ["ORCHARD", "STEPS"],
          },
          {
            id: "blossom",
            name: "Blossom Quay",
            x: 1108,
            y: 330,
            r: 58,
            side: "east",
            plate: ["BLOSSOM", "QUAY"],
          },
        ],
        rocks: [
          [440, 332, 39],
          [489, 331, 30],
          [537, 329, 33],
          [586, 332, 32],
          [634, 328, 29],
          [683, 330, 35],
          [731, 333, 36],
          [780, 334, 38],
          [518, 0, 28],
          [517, 38, 32],
          [524, 76, 27],
          [518, 114, 26],
          [520, 152, 30],
          [524, 190, 34],
          [839, 0, 31],
          [839, 38, 28],
          [837, 76, 31],
          [840, 114, 29],
          [844, 152, 28],
          [843, 190, 29],
          [676, 300, 28],
          [679, 260, 24],
          [681, 220, 28],
          [681, 180, 25],
          [680, 140, 27],
          [599, 640, 34],
          [600, 598, 26],
          [603, 555, 32],
          [603, 513, 31],
          [603, 470, 28],
          [441, 360, 26],
          [436, 397, 27],
          [443, 433, 31],
          [443, 470, 32],
          [779, 360, 31],
          [782, 397, 30],
          [783, 433, 24],
          [776, 470, 26],
          [220, 30, 40],
          [1000, 30, 40],
          [230, 612, 38],
          [990, 612, 38],
          [300, 160, 24],
          [920, 500, 24],
        ],
        salvage: [
          [250, 250, 22, "crate"],
          [250, 420, 26, "sack"],
          [600, 120, 56, "drum"],
          [440, 90, 40, "crate"],
          [760, 100, 58, "motor"],
          [680, 520, 60, "motor"],
          [520, 540, 46, "bell"],
          [760, 250, 46, "bell"],
          [960, 250, 30, "crate"],
          [960, 410, 30, "sack"],
          [860, 560, 64, "drum"],
        ],
      },
      serpent: {
        id: "serpent",
        name: "Serpent Run",
        w: 1200,
        h: 720,
        water: "#264a3c",
        spawn: { x: 136, y: 600, a: -0.4 },
        summary:
          "A jungle river folded back on itself. Three long rock walls turn it into a serpent: up, over, down, over, up. The richest freight lies in the far bends, and every bend you tow it round is another chance to snag the line. Sharks circle the last two bends: if one turns toward you, run.",
        labels: [
          ["FIRST BEND", 150, 60],
          ["SECOND BEND", 450, 680],
          ["THIRD BEND", 750, 60],
          ["THE HEAD", 1050, 680],
        ],
        buoys: [
          [300, 120],
          [600, 600],
          [900, 120],
        ],
        docks: [
          {
            id: "landing",
            name: "Vine Landing",
            x: 112,
            y: 600,
            r: 58,
            side: "west",
            plate: ["VINE", "LANDING"],
          },
        ],
        rocks: [
          [301, 720, 28],
          [303, 681, 31],
          [296, 642, 30],
          [299, 602, 35],
          [301, 563, 35],
          [298, 524, 29],
          [302, 485, 31],
          [299, 445, 36],
          [302, 406, 31],
          [300, 367, 36],
          [298, 328, 36],
          [297, 288, 36],
          [300, 249, 36],
          [302, 210, 32],
          [596, 0, 33],
          [597, 39, 28],
          [603, 78, 34],
          [604, 118, 31],
          [596, 157, 34],
          [602, 196, 35],
          [604, 235, 32],
          [600, 275, 28],
          [599, 314, 29],
          [598, 353, 36],
          [600, 392, 28],
          [601, 432, 29],
          [601, 471, 31],
          [604, 510, 32],
          [903, 720, 34],
          [903, 681, 29],
          [903, 642, 36],
          [899, 602, 30],
          [902, 563, 30],
          [901, 524, 34],
          [904, 485, 29],
          [900, 445, 31],
          [896, 406, 35],
          [897, 367, 35],
          [904, 328, 33],
          [901, 288, 32],
          [899, 249, 28],
          [899, 210, 28],
          [40, 40, 30],
          [1160, 40, 34],
        ],
        salvage: [
          [180, 380, 22, "crate"],
          [140, 190, 28, "sack"],
          [450, 160, 36, "drum"],
          [440, 420, 40, "crate"],
          [470, 610, 46, "bell"],
          [750, 620, 52, "motor"],
          [740, 330, 50, "sack"],
          [760, 100, 58, "crate"],
          [1050, 110, 64, "bell"],
          [1040, 380, 70, "motor"],
          [1080, 600, 76, "drum"],
        ],
        sharks: [
          [750, 330, 70, 1, 1],
          [1050, 250, 80, 1.1, -1],
        ],
      },
      maze: {
        id: "maze",
        name: "Wreckers' Maze",
        w: 1100,
        h: 760,
        water: "#1d3034",
        spawn: { x: 136, y: 380, a: 0 },
        summary:
          "Old wreckers walled this cove into a maze to trap the ships they lured in. The wrecks are long gone, but their freight is still tucked into the dead ends. Learn the way in, and the way out with a full line, in sixty seconds. Two sharks guard dead ends. If one catches the tug, everything on the line drifts loose.",
        labels: [
          ["DEAD MAN'S CORNER", 990, 40],
          ["THE CELLAR", 990, 610],
          ["LANTERN WALK", 550, 380],
        ],
        buoys: [
          [330, 300],
          [770, 460],
          [550, 130],
        ],
        docks: [
          { id: "gate", name: "Wreck Gate", x: 112, y: 380, r: 58, side: "west", plate: ["WRECK", "GATE"] },
        ],
        rocks: [
          [217, 0, 29],
          [220, 42, 34],
          [220, 84, 29],
          [217, 127, 30],
          [219, 169, 30],
          [220, 211, 29],
          [221, 253, 33],
          [220, 506.66, 30],
          [220, 759.99, 30],
          [440, 0, 30],
          [440, 253.33, 30],
          [442, 296, 27],
          [438, 338, 33],
          [442, 380, 28],
          [441, 422, 31],
          [440, 464, 32],
          [436, 507, 28],
          [440, 506.66, 30],
          [440, 759.99, 30],
          [656, 0, 33],
          [662, 42, 28],
          [660, 84, 29],
          [663, 127, 27],
          [657, 169, 29],
          [658, 211, 34],
          [659, 253, 27],
          [660, 506.66, 30],
          [661, 507, 27],
          [664, 549, 28],
          [657, 591, 29],
          [659, 633, 26],
          [663, 676, 31],
          [659, 718, 27],
          [659, 760, 32],
          [880, 0, 30],
          [880, 253.33, 30],
          [878, 253, 28],
          [884, 296, 29],
          [878, 338, 33],
          [880, 380, 34],
          [879, 422, 30],
          [878, 464, 28],
          [882, 507, 31],
          [880, 506.66, 30],
          [880, 759.99, 30],
          [917, 253, 27],
          [953, 256, 34],
          [990, 252, 30],
          [1027, 251, 31],
          [1063, 250, 29],
          [1100, 256, 29],
          [0, 510, 29],
          [37, 507, 34],
          [73, 509, 29],
          [110, 511, 30],
          [147, 504, 32],
          [183, 510, 32],
          [220, 508, 29],
          [477, 505, 27],
          [513, 510, 29],
          [550, 503, 33],
          [587, 504, 27],
          [623, 510, 31],
        ],
        salvage: [
          [110, 130, 22, "crate"],
          [110, 640, 26, "sack"],
          [330, 380, 30, "drum"],
          [330, 120, 40, "crate"],
          [330, 640, 38, "sack"],
          [550, 640, 50, "bell"],
          [550, 380, 44, "crate"],
          [770, 380, 52, "drum"],
          [770, 120, 58, "motor"],
          [990, 130, 72, "bell"],
          [990, 380, 66, "motor"],
          [990, 640, 70, "drum"],
        ],
        sharks: [
          [990, 380, 55, 1, 1],
          [550, 650, 55, 1, -1],
        ],
      },
      ember: {
        id: "ember",
        name: "Ember Bay",
        w: 1720,
        h: 980,
        round: 90,
        expedition: true,
        water: "#22393c",
        spawn: { x: 138, y: 760, a: -0.25 },
        summary:
          "A young volcano steams in the middle of the bay. The richest freight lies in the warm water around its black rocks; the cool western shallows are slower money. Unload at Ash Quay as often as you like.",
        labels: [
          ["THE CALDERA", 900, 470],
          ["COOL SHALLOWS", 380, 620],
          ["CINDER SPIT", 1450, 220],
          ["SULPHUR REACH", 1350, 790],
        ],
        buoys: [
          [360, 700],
          [560, 560],
          [760, 760],
          [1120, 330],
          [1180, 640],
        ],
        vents: [
          [900, 430],
          [980, 520],
          [820, 520],
          [1480, 260],
        ],
        docks: [{ id: "ash", name: "Ash Quay", x: 112, y: 760, r: 60, side: "west", plate: ["ASH", "QUAY"] }],
        rocks: [
          [860, 400, 66],
          [950, 380, 56],
          [1010, 450, 60],
          [960, 540, 58],
          [860, 560, 52],
          [800, 480, 50],
          [1420, 200, 52],
          [1500, 240, 44],
          [1560, 180, 36],
          [520, 300, 44],
          [580, 260, 34],
          [300, 200, 48],
          [1200, 860, 50],
          [1280, 900, 40],
          [1600, 600, 56],
          [1640, 680, 40],
          [640, 880, 44],
          [200, 420, 36],
          [1180, 120, 42],
        ],
        salvage: [
          [270, 760, 22, "crate"],
          [420, 640, 30, "sack"],
          [520, 760, 38, "drum"],
          [400, 470, 44, "crate"],
          [660, 640, 58, "bell"],
          [700, 360, 88, "motor"],
          [1090, 560, 118, "motor"],
          [930, 650, 104, "drum"],
          [1120, 400, 126, "crate"],
          [1330, 300, 150, "motor"],
          [1600, 360, 178, "drum"],
          [1450, 720, 156, "bell"],
          [1050, 760, 96, "sack"],
          [800, 220, 112, "crate"],
        ],
      },
      gaslight: {
        id: "gaslight",
        name: "Gaslight Basin",
        w: 1640,
        h: 1000,
        round: 90,
        expedition: true,
        water: "#1c3440",
        spawn: { x: 138, y: 500, a: 0 },
        summary:
          "Night shift in the city basin. Stone breakwaters split the water into three lanes, and old moles jut into every lane from alternate sides, so each run is a slalom under the gas lamps. Each outer lane has a single gap in its breakwater: plan the way home before you hook.",
        labels: [
          ["NORTH LANE", 1000, 40],
          ["CENTRE LANE", 400, 560],
          ["SOUTH LANE", 1000, 965],
          ["THE TURNING POOL", 1460, 560],
        ],
        buoys: [
          [360, 430],
          [360, 580],
          [1300, 430],
          [1300, 580],
          [980, 420],
        ],
        docks: [
          { id: "lamp", name: "Lamp Quay", x: 112, y: 500, r: 60, side: "west", plate: ["LAMP", "QUAY"] },
        ],
        rocks: [
          [460, 337, 36],
          [530, 335, 33],
          [600, 331, 34],
          [670, 331, 34],
          [740, 334, 33],
          [810, 332, 36],
          [880, 333, 37],
          [1080, 333, 32],
          [1150, 338, 38],
          [1220, 333, 35],
          [440, 667, 38],
          [510, 664, 38],
          [740, 664, 37],
          [810, 664, 32],
          [880, 662, 36],
          [950, 667, 30],
          [1020, 664, 37],
          [1090, 664, 38],
          [1160, 661, 30],
          [1230, 668, 30],
          [598, 370, 31],
          [596, 408, 33],
          [597, 445, 28],
          [601, 483, 32],
          [604, 520, 29],
          [798, 630, 33],
          [799, 593, 27],
          [804, 555, 30],
          [798, 518, 27],
          [803, 480, 30],
          [1150, 370, 32],
          [1149, 408, 28],
          [1149, 445, 34],
          [1152, 483, 27],
          [1149, 520, 33],
          [696, 0, 27],
          [697, 36, 28],
          [700, 72, 33],
          [702, 108, 33],
          [701, 144, 26],
          [702, 180, 30],
          [1302, 0, 30],
          [1299, 36, 34],
          [1300, 72, 29],
          [1297, 108, 29],
          [1296, 144, 30],
          [1300, 180, 26],
          [562, 1000, 32],
          [558, 964, 34],
          [556, 928, 32],
          [558, 892, 34],
          [558, 856, 26],
          [563, 820, 28],
          [1154, 1000, 26],
          [1153, 964, 26],
          [1149, 928, 30],
          [1149, 892, 29],
          [1148, 856, 32],
          [1151, 820, 30],
          [300, 40, 44],
          [1100, 40, 44],
          [1500, 50, 44],
          [300, 962, 44],
          [700, 966, 44],
          [1500, 950, 44],
          [1590, 500, 40],
        ],
        salvage: [
          [260, 500, 22, "crate"],
          [470, 440, 32, "sack"],
          [700, 580, 46, "drum"],
          [980, 500, 70, "crate"],
          [1260, 560, 96, "motor"],
          [1440, 440, 128, "bell"],
          [520, 160, 52, "sack"],
          [1000, 150, 88, "motor"],
          [1460, 180, 132, "drum"],
          [400, 840, 54, "crate"],
          [850, 840, 92, "bell"],
          [1340, 830, 140, "motor"],
          [1480, 620, 160, "drum"],
        ],
      },
      aurora: {
        id: "aurora",
        name: "Aurora Fjord",
        w: 1860,
        h: 900,
        round: 90,
        expedition: true,
        water: "#183a44",
        spawn: { x: 138, y: 450, a: 0 },
        summary:
          "A long cold fjord under the northern lights. The walls close in the further east you sail, and ridges of ice-bound rock reach out from both sides of the narrows. The best freight waits at the head of the fjord, behind the tightest gap. Sharks hunt the narrows and the head: a bite drops your whole line.",
        labels: [
          ["THE MOUTH", 380, 450],
          ["THE NARROWS", 1120, 450],
          ["FJORD HEAD", 1680, 450],
          ["SEAL ROCKS", 700, 300],
        ],
        buoys: [
          [420, 360],
          [420, 540],
          [1100, 400],
          [1360, 450],
          [1580, 480],
        ],
        docks: [
          { id: "snow", name: "Snow Pier", x: 112, y: 450, r: 60, side: "west", plate: ["SNOW", "PIER"] },
        ],
        rocks: [
          [260, 40, 50],
          [460, 50, 52],
          [660, 70, 54],
          [860, 110, 56],
          [1040, 160, 58],
          [1220, 210, 58],
          [1400, 250, 56],
          [1580, 280, 54],
          [1760, 300, 58],
          [260, 860, 50],
          [460, 850, 52],
          [660, 830, 54],
          [860, 790, 56],
          [1040, 740, 58],
          [1220, 690, 58],
          [1400, 650, 56],
          [1580, 620, 54],
          [1760, 600, 58],
          [680, 240, 40],
          [740, 210, 30],
          [700, 650, 38],
          [1830, 450, 40],
          [1000, 200, 30],
          [1002, 238, 31],
          [999, 275, 31],
          [1004, 313, 30],
          [997, 350, 34],
          [1252, 680, 28],
          [1251, 640, 30],
          [1249, 600, 30],
          [1253, 560, 30],
          [1247, 520, 32],
          [1498, 280, 28],
          [1501, 318, 31],
          [1498, 357, 28],
          [1501, 395, 28],
        ],
        salvage: [
          [270, 450, 22, "crate"],
          [420, 260, 32, "sack"],
          [430, 640, 34, "drum"],
          [620, 450, 48, "crate"],
          [860, 300, 66, "bell"],
          [860, 600, 70, "motor"],
          [1100, 300, 92, "drum"],
          [1080, 560, 98, "crate"],
          [1340, 330, 126, "motor"],
          [1380, 560, 120, "sack"],
          [1600, 520, 152, "bell"],
          [1700, 400, 182, "motor"],
          [1720, 500, 170, "drum"],
        ],
        sharks: [
          [1120, 450, 80, 1, 1],
          [1650, 450, 70, 1.1, -1],
        ],
      },
      glacier: {
        id: "glacier",
        name: "Glacier Teeth",
        w: 1800,
        h: 1000,
        round: 90,
        expedition: true,
        water: "#2c6576",
        spawn: { x: 138, y: 500, a: 0 },
        summary:
          "A glacier calves into the bay in ranks of jagged bergs. Each rank has its own gaps, high and low or dead centre, so the way east is a zigzag. The deeper you go, the richer the freight, and the longer the haul home through the teeth. Sharks patrol three of the gaps between the ranks.",
        labels: [
          ["FIRST RANK", 380, 30],
          ["THE CALVING FACE", 1640, 500],
          ["BERG ALLEY", 900, 970],
        ],
        buoys: [
          [260, 300],
          [260, 700],
          [770, 500],
          [1290, 300],
          [1290, 700],
        ],
        docks: [
          { id: "berg", name: "Berg Pier", x: 112, y: 500, r: 60, side: "west", plate: ["BERG", "PIER"] },
        ],
        rocks: [
          [378, 0, 40],
          [382, 40, 32],
          [381, 80, 34],
          [383, 120, 31],
          [377, 340, 41],
          [382, 386, 40],
          [378, 431, 38],
          [384, 477, 36],
          [382, 523, 32],
          [378, 569, 37],
          [382, 614, 40],
          [377, 660, 33],
          [383, 880, 34],
          [383, 920, 41],
          [381, 960, 37],
          [383, 1000, 34],
          [644, 0, 39],
          [639, 44, 40],
          [642, 89, 34],
          [641, 133, 33],
          [640, 178, 36],
          [639, 222, 36],
          [643, 267, 39],
          [638, 311, 35],
          [639, 356, 35],
          [641, 400, 33],
          [641, 600, 36],
          [639, 644, 33],
          [637, 689, 31],
          [641, 733, 41],
          [642, 778, 40],
          [636, 822, 35],
          [636, 867, 34],
          [637, 911, 32],
          [642, 956, 40],
          [643, 1000, 38],
          [902, 0, 35],
          [898, 40, 36],
          [900, 80, 32],
          [901, 120, 36],
          [900, 340, 37],
          [898, 386, 33],
          [897, 431, 35],
          [902, 477, 41],
          [902, 523, 40],
          [903, 569, 41],
          [904, 614, 35],
          [903, 660, 38],
          [898, 880, 39],
          [898, 920, 34],
          [900, 960, 34],
          [901, 1000, 38],
          [1159, 0, 35],
          [1163, 44, 33],
          [1160, 89, 41],
          [1159, 133, 38],
          [1159, 178, 34],
          [1156, 222, 39],
          [1157, 267, 34],
          [1164, 311, 40],
          [1160, 356, 33],
          [1164, 400, 33],
          [1157, 600, 32],
          [1163, 644, 37],
          [1163, 689, 38],
          [1159, 733, 35],
          [1161, 778, 38],
          [1162, 822, 38],
          [1158, 867, 39],
          [1163, 911, 37],
          [1162, 956, 38],
          [1158, 1000, 38],
          [1417, 0, 41],
          [1422, 40, 40],
          [1419, 80, 39],
          [1420, 120, 40],
          [1423, 340, 32],
          [1422, 386, 37],
          [1424, 431, 32],
          [1420, 477, 35],
          [1421, 523, 37],
          [1420, 569, 34],
          [1417, 614, 40],
          [1421, 660, 33],
          [1421, 880, 35],
          [1422, 920, 38],
          [1419, 960, 41],
          [1419, 1000, 33],
          [1620, 260, 40],
          [1660, 740, 44],
          [1760, 500, 36],
        ],
        salvage: [
          [250, 500, 22, "crate"],
          [240, 170, 30, "sack"],
          [240, 830, 32, "drum"],
          [510, 230, 48, "crate"],
          [510, 770, 50, "sack"],
          [770, 230, 66, "bell"],
          [770, 770, 70, "motor"],
          [1030, 500, 92, "drum"],
          [1030, 180, 96, "crate"],
          [1290, 500, 120, "motor"],
          [1290, 860, 118, "sack"],
          [1580, 500, 160, "bell"],
          [1600, 120, 176, "motor"],
          [1600, 880, 184, "drum"],
        ],
        sharks: [
          [770, 230, 60, 1, 1],
          [1290, 500, 70, 1, -1],
          [1600, 500, 80, 1.15, 1],
        ],
      },
      cinder: {
        id: "cinder",
        name: "Cinder Labyrinth",
        w: 1800,
        h: 1000,
        round: 90,
        expedition: true,
        water: "#2a2a2e",
        spawn: { x: 138, y: 625, a: 0 },
        summary:
          "Lava has set into walls across this bay and made a labyrinth of black rock and steam. There is more than one way through, and some ways only lead back. Map it in your head on the first trip, then work it hard for the rest of the shift. Three sharks keep to the warm cells; one guards the Furnace.",
        labels: [
          ["THE FURNACE", 1650, 120],
          ["ASH ROW", 900, 875],
          ["SMOKE CORNER", 150, 120],
        ],
        buoys: [
          [300, 375],
          [900, 625],
          [1350, 625],
          [1500, 875],
        ],
        vents: [
          [1650, 375],
          [1350, 125],
          [750, 875],
          [450, 375],
        ],
        docks: [
          { id: "slag", name: "Slag Quay", x: 112, y: 625, r: 60, side: "west", plate: ["SLAG", "QUAY"] },
        ],
        rocks: [
          [304, 0, 30],
          [297, 42, 34],
          [303, 83, 28],
          [298, 125, 32],
          [303, 167, 28],
          [296, 208, 31],
          [297, 250, 36],
          [300, 500, 32],
          [300, 750, 32],
          [304, 792, 35],
          [302, 833, 29],
          [303, 875, 33],
          [302, 917, 36],
          [300, 958, 28],
          [297, 1000, 29],
          [600, 0, 32],
          [600, 250, 32],
          [600, 500, 32],
          [603, 542, 32],
          [598, 583, 32],
          [599, 625, 36],
          [602, 667, 28],
          [602, 708, 36],
          [599, 750, 31],
          [600, 1000, 32],
          [904, 0, 34],
          [898, 42, 33],
          [898, 83, 33],
          [896, 125, 30],
          [899, 167, 36],
          [899, 208, 33],
          [901, 250, 30],
          [900, 500, 32],
          [900, 750, 32],
          [896, 792, 35],
          [897, 833, 35],
          [901, 875, 32],
          [898, 917, 35],
          [903, 958, 30],
          [901, 1000, 32],
          [1200, 0, 32],
          [1200, 250, 32],
          [1199, 292, 28],
          [1204, 333, 28],
          [1198, 375, 34],
          [1203, 417, 33],
          [1200, 458, 36],
          [1203, 500, 31],
          [1200, 500, 32],
          [1200, 750, 32],
          [1204, 750, 35],
          [1201, 792, 35],
          [1198, 833, 29],
          [1204, 875, 35],
          [1200, 917, 29],
          [1200, 958, 31],
          [1203, 1000, 29],
          [1504, 0, 29],
          [1498, 42, 33],
          [1500, 83, 30],
          [1502, 125, 29],
          [1503, 167, 34],
          [1501, 208, 35],
          [1497, 250, 33],
          [1500, 500, 32],
          [1500, 542, 31],
          [1502, 583, 31],
          [1500, 625, 30],
          [1500, 667, 30],
          [1501, 708, 30],
          [1497, 750, 31],
          [1500, 1000, 32],
          [338, 247, 33],
          [375, 250, 33],
          [413, 249, 33],
          [450, 253, 28],
          [488, 252, 34],
          [525, 253, 29],
          [563, 250, 33],
          [938, 247, 31],
          [975, 248, 30],
          [1013, 250, 28],
          [1050, 246, 32],
          [1088, 247, 30],
          [1125, 247, 35],
          [1163, 251, 36],
          [0, 496, 28],
          [38, 502, 34],
          [75, 503, 34],
          [113, 501, 33],
          [150, 498, 29],
          [188, 499, 33],
          [225, 500, 30],
          [263, 496, 33],
          [300, 502, 30],
          [638, 502, 32],
          [675, 501, 31],
          [713, 502, 28],
          [750, 499, 32],
          [788, 502, 29],
          [825, 502, 36],
          [863, 497, 36],
          [1200, 502, 30],
          [1238, 502, 30],
          [1275, 499, 28],
          [1313, 502, 33],
          [1350, 500, 36],
          [1388, 497, 34],
          [1425, 503, 33],
          [1463, 498, 31],
          [300, 746, 31],
          [338, 749, 33],
          [375, 747, 33],
          [413, 753, 29],
          [450, 752, 33],
          [488, 749, 28],
          [525, 749, 28],
          [563, 752, 36],
        ],
        salvage: [
          [150, 870, 22, "crate"],
          [150, 375, 30, "sack"],
          [150, 130, 34, "drum"],
          [450, 625, 44, "crate"],
          [450, 130, 52, "bell"],
          [450, 870, 50, "sack"],
          [750, 375, 66, "motor"],
          [750, 625, 62, "crate"],
          [1050, 130, 92, "drum"],
          [1050, 625, 88, "sack"],
          [1050, 870, 96, "bell"],
          [1350, 375, 120, "motor"],
          [1350, 870, 126, "crate"],
          [1650, 120, 180, "motor"],
          [1650, 625, 160, "drum"],
          [1650, 870, 150, "bell"],
        ],
        sharks: [
          [1650, 125, 60, 1.1, 1],
          [1050, 375, 60, 1, -1],
          [1350, 875, 60, 1, 1],
        ],
      },
    },
    OW_RULES = {
      bellmouth: ["surveyBest", "cable", 125],
      kelp: null,
      coral: ["harbourBest", "kelp", 120],
      petal: ["harbourBest", "coral", 150],
      serpent: ["harbourBest", "petal", 150],
      maze: ["harbourBest", "serpent", 150],
      ember: null,
      gaslight: ["surveyBest", "ember", 250],
      aurora: ["surveyBest", "gaslight", 300],
      glacier: ["surveyBest", "aurora", 300],
      cinder: ["surveyBest", "glacier", 300],
    },
    OW_SINGLE = { kelp: 1, coral: 1, petal: 1, serpent: 1, maze: 1 },
    OW_SHIFT = { bellmouth: 1, ember: 1, gaslight: 1, aurora: 1, glacier: 1, cinder: 1 };
  const OW_HAS = (t) => typeof t === "string" && Object.prototype.hasOwnProperty.call(OW_RULES, t);
  function OW_CAN(e, t) {
    const r = OW_RULES[t];
    if (r === null) return true;
    const [k, id, v] = r;
    return ((e && e[k] && e[k][id]) || 0) >= v;
  }
  function OW_NUM(v) {
    return Number.isSafeInteger(v) && v > 0 ? v : 0;
  }
  /* Sharks: map.sharks = [[cx, cy, radius, pace, dir], ...]. Each shark circles its water. If the tug comes
   * within 150 of it, inside its water and in clear sight, it chases at 78 (an empty tug does 124, a full
   * line about 63) for up to 3.5 s. A bite drops everything on the line; the shark then rests for 6 s.
   * Sharks never enter a dock circle and give up the chase when the tug reaches one. */
  function OW_SHARKS(e, dt) {
    const zones = e.map.sharks;
    if (!zones || !zones.length) return;
    e.sharks ||= zones.map((z, i) => ({
      i,
      x: z[0] + z[2],
      y: z[1],
      a: (Math.PI / 2) * (z[4] || 1),
      ang: 0,
      mode: "patrol",
      t: 0,
      rest: 1.5,
    }));
    const b = e.b,
      m = e.map,
      safe = m.docks.some((d) => Math.hypot(b.x - d.x, b.y - d.y) < d.r + 40);
    for (const k of e.sharks) {
      const [cx, cy, R, pace = 1, dir = 1] = zones[k.i];
      k.rest = Math.max(0, k.rest - dt);
      k.t += dt;
      let tx, ty, sp;
      if (k.mode === "chase") {
        if (k.t > 3.5 || safe || Math.hypot(k.x - cx, k.y - cy) > R + 260 || !Qt(m, k, b, 8)) {
          k.mode = "patrol";
          k.rest = 2.5;
          continue;
        }
        tx = b.x;
        ty = b.y;
        sp = 78;
      } else {
        k.ang += ((dir * pace * 55) / R) * dt;
        tx = cx + R * Math.cos(k.ang);
        ty = cy + R * Math.sin(k.ang);
        sp = Math.hypot(tx - k.x, ty - k.y) > 12 ? 95 : 70 * pace;
        if (
          !k.rest &&
          !safe &&
          Math.hypot(b.x - k.x, b.y - k.y) < 150 &&
          Math.hypot(b.x - cx, b.y - cy) < R + 150 &&
          Qt(m, k, b, 8)
        ) {
          k.mode = "chase";
          k.t = 0;
          tn(e, "sharkChase", { id: k.i });
        }
      }
      const dx = tx - k.x,
        dy = ty - k.y,
        dist = Math.hypot(dx, dy),
        step = Math.min(dist, sp * dt);
      if (dist > 1e-6) {
        const q = { x: k.x + (dx / dist) * step, y: k.y + (dy / dist) * step };
        if (!fn(m, q, 12) && !m.docks.some((d) => Math.hypot(q.x - d.x, q.y - d.y) < d.r + 20)) {
          k.x = q.x;
          k.y = q.y;
        } else if (k.mode === "chase") {
          k.mode = "patrol";
          k.rest = 2.5;
        }
        const want = Math.atan2(dy, dx);
        let turn = want - k.a;
        turn = Math.atan2(Math.sin(turn), Math.cos(turn));
        k.a += Math.max(-6 * dt, Math.min(6 * dt, turn));
      }
      if (k.mode === "chase" && Math.hypot(b.x - k.x, b.y - k.y) < 26) {
        const count = e.cargo.length;
        for (const t of e.cargo.splice(0)) {
          t.cradled && ((t.x = b.x - 30 * Math.cos(b.a)), (t.y = b.y - 30 * Math.sin(b.a)));
          t.cool = 2.35;
          t.impactReady = !1;
          delete t.cradled;
          delete t.warned;
          delete t.snag;
          delete t.eyeLeg;
          e.floats.push(t);
          e.dropped++;
        }
        b.speed *= 0.25;
        k.mode = "patrol";
        k.rest = 6;
        tn(e, "shark", { count });
      }
    }
  }

  /* Hooking with a long line: the old code dropped the new piece 45 units behind the last piece along
   * the tug's heading, which on a bending line could land inside a rock or another piece and snag at once.
   * Now the piece joins the front of the line right where the tug caught it. If a rope tool needs the
   * line's order kept, it goes to the first clear spot just behind the last piece, following the line. */
  // Never winch a short pickup into rock to fit its nominal line length.
  // Pay out only the blocked part of the new link. It can shorten but not
  // lengthen: sailing away still loads the rope and counts a real collision.
  function OW_LINK_BLOCKED(e, r, p, d, lead) {
    const frac = 1 - lead / d;
    const to = { x: r.x + (p.x - r.x) * frac, y: r.y + (p.y - r.y) * frac };
    return e.map.rocks.some((rock) => !Z(e, rock) && x(r, to, rock[0], rock[1], rock[2] + 0.77 * r.r) <= 1);
  }
  function OW_SAFE_PICKUP(e, r, s, d) {
    const tail = e.cargo.at(-1);
    if (!tail || tail.cradled || d > 57) return;
    const lead = Gt(e, e.cargo.length, r);
    if (d > lead && OW_LINK_BLOCKED(e, r, s, d, lead)) r.owTakeUp = { id: tail.id, limit: d };
  }
  function OW_TAKE_UP(e, r, p, d, lead) {
    const q = r.owTakeUp;
    if (q.id !== p.id || d <= lead || !OW_LINK_BLOCKED(e, r, p, d, lead)) {
      delete r.owTakeUp;
      return lead;
    }
    q.limit = Math.min(q.limit, d);
    return Math.max(lead, q.limit);
  }
  function OW_HOOK(e, r, s, o) {
    const busy =
      e.snatchBlock ||
      e.blockHaul ||
      e.pushFork ||
      e.forkWork ||
      e.drogue ||
      e.drogueRig ||
      e.sweepRun ||
      e.crossbeam ||
      e.beamWork ||
      e.shuntWork ||
      e.handoffWork ||
      e.cradleWork ||
      e.longLead ||
      e.soundingRun ||
      e.soundingReceipt ||
      e.cargo.some((q) => q.cradled);
    if (!busy) return true;
    const tail = e.cargo.at(-1),
      prev = e.cargo.at(-2) || o;
    let ux = tail ? tail.x - prev.x : -Math.cos(o.a),
      uy = tail ? tail.y - prev.y : -Math.sin(o.a);
    const n = Math.hypot(ux, uy);
    n < 1e-6 ? ((ux = -Math.cos(o.a)), (uy = -Math.sin(o.a))) : ((ux /= n), (uy /= n));
    const L = 27 + 0.22 * r.r,
      others = [...e.cargo, ...e.floats];
    for (const da of [0, 0.45, -0.45, 0.9, -0.9, 1.35, -1.35, 1.8, -1.8, 2.4, -2.4, 3.14]) {
      const cs = Math.cos(da),
        sn = Math.sin(da),
        q = { x: s.x + (ux * cs - uy * sn) * L, y: s.y + (ux * sn + uy * cs) * L };
      if (
        Yt(e.map, q, r.r) &&
        !ee(e, q, 0.77 * r.r + 3) &&
        Qt(e.map, s, q, 0.55 * r.r) &&
        !others.some((w) => w !== r && Math.hypot(w.x - q.x, w.y - q.y) < w.r + r.r + 2)
      ) {
        r.x = q.x;
        r.y = q.y;
        return false;
      }
    }
    return false;
  }
  const t = 60,
    n = 2 * Math.PI,
    r = { id: "west", name: "West Dock", x: 117, y: 468, r: 58, side: "west", plate: ["WEST", "DOCK"] },
    a = [
      [345, 230, 37],
      [390, 207, 42],
      [439, 225, 32],
      [467, 267, 43],
      [425, 275, 32],
      [670, 457, 37],
      [703, 485, 44],
      [739, 462, 35],
      [647, 495, 27],
      [80, 117, 40],
      [113, 94, 30],
      [65, 155, 28],
      [575, 79, 24],
      [597, 54, 31],
    ],
    o = [
      [225, 415, 20, "crate"],
      [279, 321, 25, "sack"],
      [525, 394, 38, "bell"],
      [565, 182, 45, "bell"],
      [671, 279, 62, "motor"],
      [405, 118, 49, "motor"],
      [712, 113, 40, "crate"],
      [386, 491, 30, "sack"],
      [532, 532, 43, "drum"],
      [735, 370, 65, "motor"],
      [198, 188, 35, "crate"],
      [263, 112, 45, "sack"],
    ],
    i = (e) =>
      Object.freeze({
        ...e,
        spawn: Object.freeze(e.spawn),
        docks: Object.freeze(e.docks.map((e) => Object.freeze({ ...e, plate: Object.freeze(e.plate) }))),
        rocks: Object.freeze(e.rocks.map(Object.freeze)),
        salvage: Object.freeze(e.salvage.map(Object.freeze)),
        crossings: Object.freeze((e.crossings || []).map(Object.freeze)),
      }),
    s = Object.freeze({
      gale: i({
        id: "gale",
        buoys: [
          [319, 288],
          [480, 327],
          [605, 442],
          [720, 419],
          [502, 243],
          [184, 495],
          [164, 405],
        ],
        name: "Gale Point",
        w: 800,
        h: 600,
        spawn: { x: 132, y: 456, a: -0.47 },
        docks: [r],
        rocks: a,
        salvage: o,
      }),
      cutwater: i({
        id: "cutwater",
        buoys: [
          [522, 396],
          [620, 395],
          [527, 295],
          [616, 291],
          [874, 400],
          [965, 367],
          [1001, 250],
          [176, 581],
        ],
        name: "Cutwater Reach",
        w: 1160,
        h: 720,
        spawn: { x: 130, y: 538, a: -0.14 },
        docks: [
          { id: "ferry", name: "Ferry Slip", x: 110, y: 540, r: 58, side: "west", plate: ["FERRY", "SLIP"] },
          { id: "rail", name: "Rail Quay", x: 1050, y: 177, r: 62, side: "east", plate: ["RAIL", "QUAY"] },
        ],
        rocks: [
          [215, 323, 49],
          [307, 350, 49],
          [392, 337, 52],
          [483, 349, 47],
          [658, 343, 47],
          [745, 329, 49],
          [828, 351, 45],
          [1e3, 417, 51],
          [1090, 403, 55],
          [1107, 490, 45],
          [763, 101, 44],
          [843, 115, 35],
          [91, 135, 49],
          [176, 103, 47],
          [247, 159, 42],
          [457, 610, 44],
          [543, 601, 38],
        ],
        salvage: [
          [229, 520, 26, "crate"],
          [339, 464, 34, "sack"],
          [584, 492, 52, "drum"],
          [739, 506, 65, "motor"],
          [930, 470, 79, "motor"],
          [888, 241, 51, "crate"],
          [771, 211, 57, "sack"],
          [547, 175, 74, "drum"],
          [406, 204, 57, "motor"],
          [949, 570, 42, "sack"],
        ],
        divide: 350,
        crossings: [
          { x: 138, y: 350, loadPenalty: 4 },
          { x: 571, y: 350, loadPenalty: 12 },
          { x: 931, y: 350, loadPenalty: 0 },
        ],
      }),
      slingwater: i({
        id: "slingwater",
        name: "Slingwater Mill",
        w: 980,
        h: 650,
        spawn: { x: 127, y: 421, a: -0.08 },
        summary:
          "The mill buys canvas bales by springline. Tow the striped bale past the brass post, then slip it between the two green fenders.",
        labels: [
          ["SALT MARSH", 254, 145],
          ["MILL RACE", 715, 263],
          ["FLOUR STORES", 830, 518],
        ],
        buoys: [
          [251, 467],
          [385, 463],
          [736, 491],
        ],
        water: "#365e55",
        docks: [
          { id: "steps", name: "Fish Steps", x: 105, y: 422, r: 59, side: "west", plate: ["FISH", "STEPS"] },
          {
            id: "stores",
            name: "Flour Stores",
            x: 886,
            y: 432,
            r: 52,
            side: "east",
            plate: ["FLOUR", "STORES"],
          },
        ],
        rocks: [
          [85, 143, 51],
          [161, 115, 43],
          [240, 95, 36],
          [407, 180, 31],
          [468, 150, 50],
          [663, 161, 41],
          [837, 170, 39],
          [808, 552, 32],
          [745, 572, 45],
          [397, 575, 40],
          [303, 548, 30],
          [543, 523, 26],
          [642, 278, 23],
          [687, 427, 20],
        ],
        salvage: [
          [233, 410, 47, "crate"],
          [227, 319, 28, "sack"],
          [498, 320, 49, "drum"],
          [553, 453, 55, "bell"],
          [780, 342, 61, "motor"],
          [676, 508, 53, "drum"],
          [360, 241, 46, "sack"],
        ],
        sling: k(
          "mill",
          "Canvas bale",
          "Mill chute",
          "#cf9a43",
          455,
          409,
          41,
          667,
          367,
          1,
          0,
          50,
          168,
          1.04,
          1,
          0,
          0,
        ),
      }),
      fiddler: i({
        id: "fiddler",
        name: "Fiddler’s Elbow",
        w: 1190,
        h: 780,
        spawn: { x: 131, y: 574, a: -0.18 },
        summary:
          "A herring float and a crooked tide. Pass the Elbow post, feather the turn and cast north through the narrow jaws. The cross-ebb sets loose freight east.",
        labels: [
          ["HOOK BANK", 334, 267],
          ["THE ELBOW", 681, 546],
          ["HERRING STAITH", 843, 215],
          ["SALT HOUSE", 923, 650],
        ],
        buoys: [
          [318, 597],
          [447, 502],
          [568, 418],
          [885, 477],
          [937, 390],
        ],
        water: "#284d64",
        docks: [
          { id: "net", name: "Net Wharf", x: 103, y: 576, r: 58, side: "west", plate: ["NET", "WHARF"] },
          { id: "ice", name: "Ice House", x: 1090, y: 301, r: 52, side: "east", plate: ["ICE", "HOUSE"] },
        ],
        rocks: [
          [178, 375, 53],
          [261, 349, 52],
          [342, 344, 37],
          [414, 358, 33],
          [473, 239, 48],
          [547, 230, 32],
          [759, 544, 40],
          [820, 568, 42],
          [883, 548, 29],
          [922, 382, 42],
          [978, 426, 36],
          [785, 293, 22],
          [633, 283, 22],
          [647, 135, 40],
          [624, 683, 43],
          [470, 657, 46],
          [1011, 131, 36],
          [951, 119, 40],
        ],
        salvage: [
          [251, 552, 67, "drum"],
          [340, 452, 49, "crate"],
          [485, 551, 62, "bell"],
          [618, 421, 73, "motor"],
          [875, 310, 83, "sack"],
          [839, 176, 91, "motor"],
          [1008, 590, 66, "crate"],
          [528, 310, 68, "sack"],
        ],
        sling: k(
          "elbow",
          "Iced herring",
          "Smokehouse jaws",
          "#7cc3d9",
          681,
          482,
          45,
          708,
          260,
          0,
          -1,
          32,
          282,
          1.02,
          -1,
          52,
          0,
        ),
      }),
      cable: i({
        id: "cable",
        name: "Cable Sound",
        w: 1760,
        h: 940,
        round: 90,
        expedition: !0,
        water: "#294f53",
        spawn: { x: 135, y: 598, a: -0.04 },
        docks: [
          { id: "spool", name: "Spool Quay", x: 110, y: 600, r: 60, side: "west", plate: ["SPOOL", "QUAY"] },
        ],
        summary:
          "One quay, two choices. Sweep the buoy line for easy freight or run east past the cable towers for heavier pay. Nothing sells out there. Bring it all back to Spool Quay.",
        labels: [
          ["THE HOME LEAD", 346, 673],
          ["NORTH OF THE CABLE", 1070, 297],
          ["CUT ENDS", 1486, 500],
          ["WIRE BANK", 835, 738],
        ],
        buoys: [
          [340, 650],
          [581, 638],
          [734, 525],
          [1124, 490],
          [1320, 585],
        ],
        rocks: [
          [340, 290, 54],
          [424, 267, 48],
          [483, 293, 40],
          [510, 337, 31],
          [745, 348, 60],
          [813, 327, 50],
          [887, 310, 36],
          [726, 735, 52],
          [807, 754, 48],
          [897, 743, 42],
          [986, 733, 30],
          [1100, 167, 62],
          [1204, 157, 49],
          [1269, 186, 40],
          [1240, 419, 36],
          [1326, 397, 41],
          [1354, 778, 58],
          [1429, 800, 44],
          [1646, 314, 50],
          [1609, 366, 33],
          [305, 839, 43],
        ],
        salvage: [
          [265, 600, 22, "crate"],
          [439, 556, 33, "sack"],
          [626, 563, 46, "drum"],
          [620, 440, 58, "bell"],
          [972, 534, 89, "crate"],
          [1105, 365, 119, "motor"],
          [1398, 291, 157, "motor"],
          [1505, 547, 174, "drum"],
          [1485, 654, 142, "bell"],
          [1134, 668, 96, "sack"],
          [943, 188, 108, "crate"],
          [529, 796, 57, "sack"],
          [1573, 150, 186, "motor"],
          [982, 867, 94, "crate"],
        ],
      }),
      lantern: i({
        id: "lantern",
        name: "Lantern Narrows",
        w: 1590,
        h: 1310,
        round: 90,
        expedition: !0,
        water: "#364f60",
        spawn: { x: 143, y: 1061, a: -0.25 },
        docks: [
          {
            id: "wick",
            name: "Wick Landing",
            x: 110,
            y: 1070,
            r: 65,
            side: "west",
            plate: ["WICK", "LANDING"],
          },
        ],
        summary:
          "The lower reach carries cheap stores. Thread the central narrows for the bell cargo above the islands, or tow the long way round their eastern tip. Wick Landing is the only buyer.",
        labels: [
          ["LOWER REACH", 455, 1122],
          ["THE NARROWS", 730, 695],
          ["EAST ABOUT", 1400, 829],
          ["BELL WATER", 911, 235],
          ["LAMP BLACK", 295, 370],
        ],
        buoys: [
          [499, 972],
          [615, 829],
          [747, 652],
          [775, 506],
          [1284, 698],
          [1397, 568],
          [492, 387],
        ],
        rocks: [
          [175, 771, 51],
          [265, 721, 58],
          [363, 690, 61],
          [472, 670, 59],
          [578, 650, 54],
          [618, 587, 35],
          [874, 633, 56],
          [965, 653, 57],
          [1060, 674, 54],
          [1147, 713, 51],
          [1208, 737, 37],
          [314, 333, 63],
          [397, 288, 46],
          [574, 305, 55],
          [625, 261, 33],
          [996, 361, 45],
          [1092, 380, 53],
          [1166, 411, 36],
          [1190, 974, 68],
          [1280, 1004, 51],
          [831, 1115, 53],
          [897, 1138, 39],
          [805, 78, 45],
          [1250, 141, 48],
          [1432, 358, 48],
        ],
        salvage: [
          [280, 1040, 25, "sack"],
          [467, 946, 38, "crate"],
          [626, 896, 52, "drum"],
          [514, 810, 67, "sack"],
          [720, 600, 98, "motor"],
          [796, 442, 128, "drum"],
          [646, 385, 153, "bell"],
          [824, 207, 212, "motor"],
          [1123, 200, 221, "bell"],
          [1324, 493, 178, "crate"],
          [1410, 810, 114, "motor"],
          [1110, 874, 85, "sack"],
          [658, 1205, 68, "crate"],
          [219, 470, 133, "drum"],
          [415, 159, 197, "motor"],
        ],
      }),
      boom: i({
        id: "boom",
        name: "Boomtown Reach",
        w: 1680,
        h: 1e3,
        round: 90,
        expedition: !0,
        water: "#425b55",
        spawn: { x: 137, y: 710, a: 0 },
        docks: [
          { id: "saw", name: "Sawpit Slip", x: 107, y: 710, r: 60, side: "west", plate: ["SAWPIT", "SLIP"] },
        ],
        summary:
          "The log booms broke. Two timber bundles circle the mill islands. Aim ahead of a bundle to intercept it, or work the anchored freight in Shore Lane. Bring every load to Sawpit Slip.",
        labels: [
          ["SHORE LANE", 383, 794],
          ["SAWPIT EDDY", 583, 400],
          ["UPPER BOOM", 1205, 275],
          ["OLD MILL CUT", 906, 677],
          ["RACK WATER", 1215, 837],
        ],
        buoys: [
          [349, 633],
          [417, 478],
          [811, 554],
          [904, 451],
          [1447, 482],
          [1027, 649],
        ],
        rocks: [
          [261, 417, 44],
          [324, 378, 37],
          [397, 351, 28],
          [582, 461, 43],
          [642, 463, 32],
          [850, 255, 51],
          [907, 192, 46],
          [1182, 315, 57],
          [1258, 326, 38],
          [1512, 174, 51],
          [1556, 235, 41],
          [805, 702, 42],
          [870, 738, 34],
          [943, 824, 54],
          [1034, 838, 39],
          [1355, 696, 53],
          [1430, 667, 53],
          [1567, 707, 32],
          [366, 925, 47],
        ],
        salvage: [
          [268, 710, 23, "crate"],
          [415, 671, 35, "sack"],
          [577, 647, 47, "bell"],
          [429, 811, 42, "drum"],
          [805, 468, 105, "crate"],
          [1484, 322, 162, "crate"],
          [883, 498, 68, "sack"],
          [972, 609, 78, "motor"],
          [1279, 514, 102, "bell"],
          [1467, 856, 147, "motor"],
          [1131, 739, 84, "drum"],
          [512, 240, 65, "sack"],
          [1501, 84, 139, "crate"],
        ],
        eddies: Object.freeze([
          Object.freeze({ id: 4, x: 595, y: 468, rx: 210, ry: 104, period: 27, phase: 0, sign: 1 }),
          Object.freeze({ id: 5, x: 1210, y: 322, rx: 274, ry: 132, period: 31, phase: 0, sign: -1 }),
        ]),
      }),
      brine: i({
        id: "brine",
        name: "Brine Kilns",
        w: 1640,
        h: 920,
        round: 90,
        expedition: !0,
        water: "#315c5c",
        spawn: { x: 141, y: 480, a: -0.05 },
        docks: [
          {
            id: "saltsteps",
            name: "Salt Steps",
            x: 108,
            y: 482,
            r: 62,
            side: "west",
            plate: ["SALT", "STEPS"],
          },
        ],
        summary:
          "Cross the marked salt pan with one or two pieces at any tide. At low water, three or more drag in the mud. Catch high water with a long tow, or take the deep channel north. Salt Steps buys every load.",
        labels: [
          ["PAN ROAD", 824, 450],
          ["DEEP LEAT", 825, 183],
          ["KILN LANDING", 1390, 358],
          ["BRINE YARD", 275, 555],
        ],
        buoys: [
          [480, 449],
          [916, 298],
          [1213, 447],
          [528, 247],
          [812, 211],
          [1090, 233],
        ],
        rocks: [
          [267, 246, 53],
          [327, 221, 42],
          [420, 201, 28],
          [638, 62, 53],
          [722, 71, 44],
          [984, 78, 47],
          [1039, 107, 37],
          [1290, 153, 55],
          [1365, 161, 44],
          [1450, 126, 34],
          [1540, 574, 43],
          [1469, 611, 38],
          [414, 710, 49],
          [583, 688, 57],
          [680, 707, 58],
          [793, 688, 59],
          [911, 697, 60],
          [1020, 693, 52],
          [1142, 700, 49],
          [1270, 770, 49],
        ],
        salvage: [
          [276, 480, 27, "sack"],
          [407, 429, 43, "crate"],
          [341, 562, 49, "drum"],
          [729, 450, 69, "sack"],
          [1256, 458, 129, "motor"],
          [1360, 425, 158, "bell"],
          [1458, 404, 169, "drum"],
          [1148, 254, 91, "crate"],
          [817, 169, 73, "drum"],
          [592, 264, 49, "bell"],
          [1474, 255, 150, "motor"],
          [257, 746, 39, "crate"],
          [1065, 526, 198, "bell"],
        ],
        pan: Object.freeze({ x: 831, y: 454, rx: 374, ry: 156, period: 36, high: 14, minLoad: 3 }),
      }),
      needle: i({
        id: "needle",
        name: "Needle Pass",
        w: 1620,
        h: 960,
        round: 90,
        expedition: !0,
        water: "#355565",
        spawn: { x: 116, y: 635, a: -0.18 },
        docks: [
          { id: "eye", name: "Eyelet Quay", x: 98, y: 639, r: 60, side: "west", plate: ["EYELET", "QUAY"] },
        ],
        summary:
          "Two broken training walls guard the foundry freight. Their gaps do not line up. Slip a short tow through the dogleg or take the wide southern end with a longer line. Only Eyelet Quay pays.",
        labels: [
          ["MENDING YARD", 355, 741],
          ["NEEDLE PASS", 788, 447],
          ["THE FOUNDRY", 1290, 289],
          ["SOUTH ABOUT", 814, 884],
        ],
        buoys: [
          [555, 595],
          [656, 461],
          [765, 481],
          [834, 394],
          [950, 372],
          [1007, 516],
          [855, 819],
        ],
        rocks: [
          [676, 103, 74],
          [675, 220, 64],
          [680, 323, 57],
          [673, 565, 58],
          [667, 653, 54],
          [658, 739, 38],
          [924, 87, 67],
          [921, 195, 56],
          [926, 257, 31],
          [925, 471, 66],
          [920, 568, 51],
          [930, 653, 48],
          [933, 735, 40],
          [314, 382, 43],
          [356, 341, 36],
          [431, 181, 50],
          [503, 143, 42],
          [1248, 520, 47],
          [1332, 540, 53],
          [1424, 523, 47],
          [1276, 780, 43],
          [1371, 767, 60],
          [1504, 124, 46],
          [1464, 169, 31],
          [222, 839, 42],
        ],
        salvage: [
          [247, 610, 22, "crate"],
          [401, 565, 36, "sack"],
          [426, 690, 43, "drum"],
          [570, 422, 59, "bell"],
          [785, 408, 77, "crate"],
          [1109, 344, 126, "motor"],
          [1277, 294, 161, "drum"],
          [1460, 376, 188, "bell"],
          [1220, 633, 103, "crate"],
          [1439, 679, 136, "motor"],
          [1018, 846, 63, "sack"],
          [486, 791, 47, "sack"],
          [1155, 168, 96, "bell"],
        ],
      }),
      ...Object.fromEntries(Object.entries(OW_DATA).map(([k, v]) => [k, i(v)])),
    }),
    l = Object.freeze(["bells", "motors"]),
    d = (e, t, n) => Math.max(t, Math.min(n, e)),
    c = (e, t) => Math.hypot(e.x - t.x, e.y - t.y),
    u = (e, t) => Math.atan2(t, e),
    h = (e, t) => ((e - t + 3 * Math.PI) % n) - Math.PI,
    p = { crate: 14, sack: 13, drum: 16, motor: 17, bell: 16 },
    f = 11,
    g = Object.freeze({
      stock: Object.freeze({ name: "Stock", price: 0, speed: 1, speedDrag: 0.16, turnDrag: 0.2, slowTurn: 0 }),
      rudder: Object.freeze({
        name: "Harbour Rudder",
        price: 150,
        speed: 0.9,
        speedDrag: 0.16,
        turnDrag: 0.2,
        slowTurn: 0.3,
      }),
      haul: Object.freeze({
        name: "Haul Gear",
        price: 260,
        speed: 1,
        speedDrag: 0.105,
        turnDrag: 0.26,
        slowTurn: 0,
      }),
    }),
    m = Object.freeze(["rudder", "haul"]);
  function k(e, t, n, r, a, o, i, s, l, d, c, u, h, p, f, g, m) {
    return Object.freeze({
      id: e,
      freight: t,
      name: n,
      colour: r,
      post: Object.freeze({ x: a, y: o }),
      orbit: i,
      gate: Object.freeze({ x: s, y: l, nx: d, ny: c, half: u }),
      markedId: 0,
      price: h,
      rate: p,
      sign: f,
      ax: g,
      ay: m,
      capture: i + 15,
      releaseSpeed: "mill" === e ? 225 : 245,
      unlock: "mill" === e ? "Bank any tow in Cutwater Reach." : "Land the mill cast and bank its ticket.",
    });
  }
  const b = (e) => "slingwater" === e || "fiddler" === e;
  function y(e, t) {
    if (OW_HAS(t)) return OW_CAN(e, t);
    return (
      "gale" === t ||
      "cable" === t ||
      "boom" === t ||
      ("brine" === t
        ? Math.max(e.surveyBest?.boom || 0, e.surveyBest?.cable || 0) >= 150
        : "needle" === t
          ? (e.surveyBest?.boom || 0) >= 250
          : "lantern" === t
            ? (e.surveyBest?.cable || 0) >= 300
            : !!W(e) &&
              ("cutwater" === t ||
                (e.reachBest > 0 &&
                  ("slingwater" === t || ("fiddler" === t && !0 === e.slingStamps?.includes("slingwater"))))))
    );
  }
  function w(e, t, n) {
    const r = e.map.sling;
    if (!r) return;
    if (e.collarJob)
      return void (function (e, t) {
        const n = e.collarJob,
          r = e.cargo[0],
          a = e.map.sling;
        if (1 !== e.cargo.length || r.id !== n.id) return void delete e.collarJob;
        n.left = Math.max(0, n.left - t);
        const o = 1 - n.left / n.seconds,
          i = o * o * (3 - 2 * o);
        (r.x = n.x + (n.aim.x - n.x) * i),
          (r.y = n.y + (n.aim.y - n.y) * i),
          n.left <= 1e-7 &&
            (e.cargo.shift(),
            (e.spring = {
              c: r,
              angle: u(r.x - a.post.x, r.y - a.post.y),
              radius: c(r, a.post),
              rate: a.rate,
              t: 0,
              collared: !0,
            }),
            (e.collarSpent = !0),
            delete e.collarJob,
            tn(e, "collarSet", { kind: r.kind }));
      })(e, t);
    if (!e.spring && !e.flights.length) {
      const t = e.cargo.findIndex((e) => e.marked && c(e, r.post) <= r.capture);
      if (t >= 0) {
        const n = e.cargo.splice(t, 1)[0],
          a = n.x - r.post.x,
          o = n.y - r.post.y,
          i = Math.hypot(a, o);
        (e.spring = { c: n, angle: Math.atan2(o, a), radius: Math.max(5, i), rate: r.rate, t: 0 }),
          tn(e, "spring", { kind: n.kind, name: r.freight });
      }
    }
    const a = e.spring;
    if (a) {
      if (
        ((a.t += t),
        Zt(e, "releasesight") && (a.sighting = !!n.brake),
        (a.rate += (r.rate * (n.brake ? 0.46 : 1) - a.rate) * Math.min(1, 5 * t)),
        a.pawl)
      ) {
        const n = a.pawl,
          o = (2 * Math.max(0, n.left - 0.5 * t)) / n.seconds - 1;
        (a.angle += a.rate * r.sign * o * t),
          (n.left -= t),
          n.left <= 1e-7 && (delete a.pawl, (a.backwind = !0), tn(e, "pawlDone"));
      } else a.angle += a.rate * r.sign * (a.backwind ? -1 : 1) * t;
      (a.radius += (r.orbit - a.radius) * Math.min(1, 4 * t)),
        (a.c.x = r.post.x + Math.cos(a.angle) * a.radius),
        (a.c.y = r.post.y + Math.sin(a.angle) * a.radius),
        (a.c.a =
          a.angle +
          0.5 * Math.PI * r.sign * (a.backwind || (a.pawl && a.pawl.left <= 0.5 * a.pawl.seconds) ? -1 : 1));
    }
    for (let n = e.flights.length - 1; n >= 0; n--) {
      const a = e.flights[n],
        o = a.c,
        i = a.x,
        s = a.y,
        l = { x: i, y: s },
        c = 0.35,
        u = Math.exp(-c * t),
        h = (1 - u) / c,
        p = a.check && De(e, a, l),
        f = p ? r.ax + p.x : r.ax,
        g = p ? r.ay + p.y : r.ay,
        m = i + a.vx * h + (f * (t - h)) / c,
        k = s + a.vy * h + (g * (t - h)) / c;
      (a.vx = a.vx * u + f * h), (a.vy = a.vy * u + g * h);
      const b = { x: m, y: k },
        y = r.gate,
        w = 0.48 * o.r;
      let M = 2;
      for (const [t, n, r] of e.map.rocks) M = Math.min(M, x(l, b, t, n, r + w));
      for (const e of [-1, 1]) {
        const t = (y.half + 5) * e;
        M = Math.min(M, x(l, b, y.x - y.ny * t, y.y + y.nx * t, 5 + w));
      }
      for (const [t, n, r, a] of [
        [i, m, 18, e.map.w - 18],
        [s, k, 18, e.map.h - 18],
      ])
        n < r && n !== t && (M = Math.min(M, (r - t) / (n - t))),
          n > a && n !== t && (M = Math.min(M, (a - t) / (n - t)));
      const v = (e) => (e.x - y.x) * y.nx + (e.y - y.y) * y.ny,
        S = v(l),
        R = v(b);
      let B = 2,
        W = 1 / 0;
      if (S < 0 && R >= 0) {
        const e = -S / (R - S),
          t = i + (m - i) * e,
          n = s + (k - s) * e;
        (W = Math.abs(-(t - y.x) * y.ny + (n - y.y) * y.nx)), W <= y.half - w && (B = e);
      }
      if (((a.x = m), (a.y = k), (a.a = Math.atan2(a.vy, a.vx)), (a.age += t), B <= 1 && B < M)) {
        const t = !a.collared && W <= 0.24 * (y.half - w) ? Zt(e, "chalk") : 0,
          i = a.collared ? rt(o) : r.price + t,
          s = a.collared ? "Chute " + o.kind : r.freight;
        e.tickets.push({
          id: o.id,
          value: i,
          name: s,
          ...(t ? { precision: t } : {}),
          ...(a.collared ? { collared: !0 } : {}),
        }),
          e.flights.splice(n, 1),
          tn(e, "castLand", {
            amount: i,
            name: r.name,
            ...(t ? { precision: t } : {}),
            ...(a.collared ? { collared: !0 } : {}),
          });
        continue;
      }
      if (M <= 1 || a.age >= 2.15) {
        const t = Math.max(0, Math.min(1, M) - 0.005);
        (o.x = d(i + (m - i) * t, 20, e.map.w - 20)), (o.y = d(s + (k - s) * t, 20, e.map.h - 20));
        for (let t = 0; t < 4; t++) {
          const t = fn(e.map, o, o.r + 1);
          if (!t) break;
          const n = o.x - t[0],
            r = o.y - t[1],
            a = Math.hypot(n, r) || 1;
          (o.x = d(t[0] + (n / a) * (t[2] + o.r + 2), 20, e.map.w - 20)),
            (o.y = d(t[1] + (r / a) * (t[2] + o.r + 2), 20, e.map.h - 20));
        }
        if (
          ((o.cool = 0.8),
          (o.snag = 0),
          (o.warned = !1),
          (o.impactReady = !1),
          e.floats.push(o),
          e.flights.splice(n, 1),
          a.collared)
        ) {
          const t = o.v;
          (o.v = Math.max(1, o.v - Math.max(1, Math.ceil(0.22 * o.v)))),
            tn(e, "collarMiss", { loss: t - o.v, kind: o.kind });
        } else tn(e, "castMiss", { name: r.freight });
        continue;
      }
    }
  }
  function x(e, t, n, r, a) {
    const o = e.x - n,
      i = e.y - r,
      s = t.x - e.x,
      l = t.y - e.y,
      d = s * s + l * l,
      c = o * o + i * i - a * a;
    if (c <= 0) return 0;
    if (!d) return 2;
    const u = o * s + i * l,
      h = u * u - d * c;
    if (h < 0) return 2;
    const p = (-u - Math.sqrt(h)) / d;
    return p >= 0 && p <= 1 ? p : 2;
  }
  function M(e) {
    const t = e.map.sling;
    return e.spring.rate <= 0.64 * t.rate ? Zt(e, "feather") : 0;
  }
  function v(e) {
    const t = e.map.sling,
      n = e.spring,
      r = t.releaseSpeed * (n.collared ? ("mill" === t.id ? 0.84 : 0.88) : 1) * (1 - M(e) / 100),
      a = n.backwind ? -t.sign : t.sign;
    return { vx: -Math.sin(n.angle) * a * r, vy: Math.cos(n.angle) * a * r };
  }
  function S(e) {
    const t = e.map.sling;
    if (!t) return { ready: !1, label: "Cast off", detail: "" };
    if (e.spring?.pawl && "run" === e.phase)
      return {
        ready: !1,
        label: "Changing hand",
        detail: "Changing hand · " + Math.ceil(e.spring.pawl.left) + "s until the pawl seats.",
      };
    if (e.spring && "run" === e.phase) {
      const n = e.spring,
        { vx: r, vy: a } = v(e),
        o = { x: n.c.x, y: n.c.y },
        i = M(e),
        s = n.sighting ? Zt(e, "releasesight") : 0;
      return {
        ready: !0,
        label: "Cast off",
        detail: n.collared
          ? "Heavy cast. Aim at " + t.name + ". One try; let the spring spin up for more reach."
          : "Brake to slow the swing. Slip the line toward " +
            t.name +
            "." +
            (i ? " Feather cast: " + i + "% less launch power." : ""),
        from: o,
        to: { x: o.x + r * (s || 0.32), y: o.y + a * (s || 0.32) },
        ...(s ? { sight: !0 } : {}),
        precisionBonus: n.collared ? 0 : Zt(e, "chalk"),
        ...(n.collared ? { collared: !0 } : {}),
        ...(i ? { feather: i } : {}),
      };
    }
    const n = e.collarJob
      ? "Fitting the heavy collar."
      : e.flights?.some((e) => e.collared)
        ? "The heavy piece is running free."
        : e.tickets?.length
          ? "Ticket aboard. Bank at either dock."
          : e.flights?.length
            ? "Freight is running free."
            : e.cargo.some((e) => e.marked)
              ? "Tow the striped freight past the spring post."
              : "Hook the striped " + t.freight.toLowerCase() + ".";
    return { ready: !1, label: e.tickets?.length ? "Ticket aboard" : "Cast off", detail: n };
  }
  const R = (e) => "string" == typeof e && Object.hasOwn(g, e),
    B = (e) =>
      ("number" != typeof e && "string" != typeof e) || !Number.isSafeInteger(Number(e))
        ? 0
        : Math.max(0, Number(e)),
    W = (e) => l.every((t) => e.contracts.includes(t)),
    O = Object.freeze(
      [
        ["coast", "Coastal Pilot", "Bank freight in five different harbours.", 5],
        ["routes", "Trade Routes", "Bank freight in ten different harbours.", 10],
        ["atlas", "Full Atlas", "Bank freight in every harbour.", 20],
        ["shifts", "Watch Captain", "Unload $300 in a single timed shift.", 300],
        ["ticket", "At the Post", "Bank a cast ticket at both sling harbours.", 2],
        ["first", "First Pay", "Bring any paying tow back to a dock.", 1],
        [
          "clean",
          "Steady Hand",
          "Bank three pieces together with your hull intact and no cargo lost that voyage.",
          3,
        ],
        ["bells", "Change Ringers", "Bring the two Gale Point bells home in the same tow.", 2],
        ["turns", "Round Tripper", "Make three paid unloads before one 90-second tide turns.", 3],
        [
          "needle",
          "Through the Eye",
          "Tow foundry freight home through both narrow gaps in Needle Pass, east gap first.",
          2,
        ],
      ].map(([e, t, n, r]) => Object.freeze({ id: e, name: t, rule: n, goal: r })),
    );
  function L(e) {
    const t = {};
    for (const { id: n, goal: r } of O) {
      const a = e?.[n];
      Number.isSafeInteger(a) && a > 0 && (t[n] = Math.min(a, r));
    }
    return Object.keys(t).length ? { marks: t } : {};
  }
  // Existing records count retroactively, without a write on load.
  function portRecord(e, t) {
    return OW_SINGLE[t]
      ? e.harbourBest?.[t] || 0
      : s[t]?.expedition
        ? e.surveyBest?.[t] || 0
        : b(t)
          ? e.slingBest?.[t] || 0
          : "cutwater" === t
            ? e.reachBest
            : e.best;
  }
  function chartMarks(p) {
    const paid = Object.keys(s).filter((id) => portRecord(p, id) > 0).length;
    return {
      coast: paid,
      routes: paid,
      atlas: paid,
      shifts: Math.max(0, ...Object.values(p.surveyBest || {})),
      ticket: p.slingStamps?.length || 0,
    };
  }
  function T(e, t, n) {
    const r = {
      ...chartMarks(e),
      first: 1,
      clean: 3 !== t.hull || t.dropped ? 0 : n.count,
      bells: n.bells,
      turns: t.trips || 0,
      needle: n.needle,
    };
    for (const { id: n, goal: a } of O) {
      const o = e.marks?.[n] || 0,
        i = Math.min(a, r[n] || 0);
      i <= o || (((e.marks ||= {})[n] = i), i === a && (t.newMarks ||= []).push(n));
    }
  }
  function P(e) {
    return {
      count: e.cargo.length,
      bells: "gale" === e.map.id ? e.cargo.filter((e) => "bell" === e.kind).length : 0,
      needle: "needle" === e.map.id ? e.cargo.reduce((e, t) => Math.max(e, t.eyeLeg || 0), 0) : 0,
    };
  }
  function A(e, t, n) {
    const r = (n) => t >= n && e.x < n,
      a = (n) => t < n && e.x >= n,
      o = (r) => n + ((e.y - n) * (r - t)) / (e.x - t);
    if ((a(925) && (e.eyeLeg = 0), a(675) && 2 === e.eyeLeg && (e.eyeLeg = 1), r(925))) {
      const t = o(925);
      e.eyeLeg = t > 288 && t < 405 ? 1 : 0;
    }
    if (r(675) && 1 === e.eyeLeg) {
      const t = o(675);
      e.eyeLeg = t > 380 && t < 507 ? 2 : 0;
    }
  }
  function C(e) {
    const r = OW_C0(e);
    let t = {};
    try {
      t = JSON.parse(e) || {};
    } catch {}
    const hb = {};
    for (const id in OW_SINGLE) {
      const v = OW_NUM(t.harbourBest?.[id]);
      v && (hb[id] = v);
    }
    Object.keys(hb).length && (r.harbourBest = hb);
    for (const id in OW_SHIFT) {
      const v = OW_NUM(t.surveyBest?.[id]);
      v && ((r.surveyBest ||= { cable: 0, lantern: 0 })[id] = v);
    }
    OW_HAS(t.port) && OW_CAN(r, t.port) && (r.port = t.port);
    const earned = chartMarks(r);
    for (const [id, value] of Object.entries(earned)) {
      if (value > 0)
        (r.marks ||= {})[id] = Math.max(r.marks[id] || 0, Math.min(value, O.find((m) => m.id === id).goal));
    }
    return r;
  }
  function OW_C0(e) {
    let t = {};
    try {
      t = JSON.parse(e) || {};
    } catch {}
    const n = m.filter((e) => Array.isArray(t.owned) && t.owned.includes(e)),
      r = l.filter((e) => Array.isArray(t.contracts) && t.contracts.includes(e)),
      a = l.every((e) => r.includes(e)),
      o = B(t.railBest);
    return (function (e, t) {
      const n = B(t.surveyBest?.cable);
      n && (e.surveyBest = { cable: n, lantern: n >= 300 ? B(t.surveyBest?.lantern) : 0 });
      const r = B(t.surveyBest?.boom);
      r && ((e.surveyBest ||= { cable: 0, lantern: 0 }), (e.surveyBest.boom = r));
      const a = B(t.surveyBest?.needle);
      a && y(e, "needle") && (e.surveyBest.needle = a);
      const o = B(t.surveyBest?.brine);
      return (
        o && y(e, "brine") && (e.surveyBest.brine = o),
        ("brine" !== t.port &&
          "needle" !== t.port &&
          "cable" !== t.port &&
          "lantern" !== t.port &&
          "boom" !== t.port) ||
          !y(e, t.port) ||
          (e.port = t.port),
        e
      );
    })(
      (function (e, t) {
        if (!y(e, "slingwater")) return e;
        (e.slingStamps = []), (e.slingBest = { slingwater: 0, fiddler: 0 });
        for (const n of ["slingwater", "fiddler"])
          y(e, n) &&
            ((e.slingBest[n] = B(t.slingBest?.[n])),
            Array.isArray(t.slingStamps) &&
              t.slingStamps.includes(n) &&
              e.slingBest[n] >= s[n].sling.price &&
              e.slingStamps.push(n));
        return (
          b(t.port) && y(e, t.port) && (e.port = t.port),
          e.slingStamps.length ||
            e.slingBest.slingwater ||
            e.slingBest.fiddler ||
            (delete e.slingStamps, delete e.slingBest),
          e
        );
      })(
        {
          ...L(t.marks),
          ...F(t),
          best: B(t.best),
          reachBest: a ? B(t.reachBest) : 0,
          sound: !0 === t.sound,
          purse: B(t.purse),
          owned: n,
          equipped: n.includes(t.equipped) ? t.equipped : "stock",
          contracts: r,
          port: a && "cutwater" === t.port ? "cutwater" : "gale",
          railBest: a && o <= 600 ? o : 0,
        },
        t,
      ),
      t,
    );
  }
  const H = Object.freeze(["Pilotage", "Heavy Haul", "Deckwork"]),
    N = Object.freeze(
      [
        {
          id: "brake",
          name: "Band Brake",
          branch: "Shared Basics",
          prices: [95, 230, 525],
          values: [20, 35, 50],
          effect: (e) => "Brake " + e + "% harder while holding Brake.",
        },
        {
          id: "snub",
          name: "Snubbing Drum",
          branch: "Pilotage",
          prices: [390, 690, 1120],
          values: [12, 23, 35],
          needs: "brake",
          kit: "rudder",
          effect: (e) => "Recover a snag for " + (e / 100).toFixed(2) + "s longer before the line parts.",
        },
        {
          id: "helm",
          name: "Hinge Rudder",
          branch: "Shared Basics",
          prices: [420, 730, 1160],
          values: [30, 55, 85],
          needs: "brake",
          kit: "rudder",
          effect: (e) => "With cargo, turn " + e + "% faster while holding Brake. Release to drive normally.",
        },
        {
          id: "pilot",
          name: "Homewater Prop",
          branch: "Pilotage",
          prices: [890, 1540, 2490],
          values: [12, 20, 30],
          needs: "helm",
          kit: "rudder",
          effect: (e) =>
            "Tow toward your departure quay for +" + e + "% speed. The boost cuts out on a cross-heading.",
        },
        {
          id: "fender",
          name: "Cork Fenders",
          branch: "Pilotage",
          prices: [660, 1180, 1960],
          values: [1, 2, 3],
          needs: "snub",
          kit: "rudder",
          effect: (e) =>
            "On timed expeditions, collisions dock " +
            (10 - e) +
            "% of each crate’s value instead of 10%. Hull damage is unchanged.",
        },
        {
          id: "screw",
          name: "Light Screw",
          branch: "Pilotage",
          prices: [1260, 2180, 3550],
          values: [10, 17, 25],
          needs: "pilot",
          kit: "rudder",
          effect: (e) => "With an empty line, accelerate " + e + "% faster. Top speed is unchanged.",
        },
        {
          id: "chalk",
          name: "Chalk Line",
          branch: "Deckwork",
          prices: [650, 1050, 1690],
          values: [20, 35, 55],
          needs: "helm",
          kit: "rudder",
          effect: (e) =>
            "Land a slingshot cast through the middle quarter of the receiver’s clear opening to add $" +
            e +
            " to the ticket. Bank it to get paid.",
        },
        {
          id: "hook",
          name: "Gathering Hook",
          branch: "Shared Basics",
          prices: [115, 265, 550],
          values: [4, 7, 10],
          effect: (e) => "Pick up floating cargo from " + e + " more chart units away.",
        },
        {
          id: "clutch",
          name: "Tow Clutch",
          branch: "Heavy Haul",
          prices: [450, 790, 1250],
          values: [12, 22, 32],
          needs: "hook",
          kit: "haul",
          effect: (e) => "With 2+ pieces, cut the speed penalty from tow weight by " + e + "%.",
        },
        {
          id: "rack",
          name: "Tandem Rack",
          branch: "Heavy Haul",
          prices: [490, 820, 1330],
          values: [1, 2, 3],
          needs: "hook",
          kit: "haul",
          effect: (e) =>
            "Add " +
            e +
            " tow slot" +
            (e > 1 ? "s" : "") +
            " (shift: " +
            (8 + e) +
            ", sprint: " +
            (5 + e) +
            "). Long tows still steer wide.",
        },
        {
          id: "bond",
          name: "Survey Bond",
          branch: "Heavy Haul",
          prices: [820, 1480, 2320],
          values: [15, 25, 40],
          needs: "rack",
          kit: "haul",
          effect: (e) =>
            "On single-quay expeditions, bank $100+ pieces with an undamaged hull for " +
            e +
            "% extra on those pieces.",
        },
        {
          id: "recovery",
          name: "Recovery Reel",
          branch: "Heavy Haul",
          prices: [680, 1260, 2040],
          values: [25, 45, 65],
          needs: "clutch",
          kit: "haul",
          effect: (e) =>
            "Rehook dropped cargo " + (e / 100).toFixed(2) + "s sooner. You still have to sail back for it.",
        },
        {
          id: "hawser",
          name: "Short Hawser",
          branch: "Heavy Haul",
          prices: [1310, 2260, 3680],
          values: [4, 8, 12],
          needs: "bond",
          kit: "haul",
          effect: (e) => "Shorten each length of towline by " + e + "%. Cargo still swings and can snag.",
        },
        {
          id: "manifest",
          name: "Mixed Manifest",
          branch: "Heavy Haul",
          prices: [940, 1540, 2300],
          values: [40, 70, 105],
          needs: "recovery",
          kit: "haul",
          effect: (e) =>
            "Earn $" + e + " once per timed shift by unloading all five cargo types together with full hull.",
        },
        {
          id: "berth",
          name: "Soft Berth",
          branch: "Deckwork",
          prices: [850, 1460, 2310],
          values: [15, 28, 44],
          needs: "helm",
          kit: "rudder",
          effect: (e) =>
            "Earn $" +
            e +
            " per shift unload with at least three pieces, full hull and the tug almost stopped inside the quay. Brake before unloading.",
        },
        {
          id: "backhaul",
          name: "Backhaul Bill",
          branch: "Heavy Haul",
          prices: [1090, 1770, 2710],
          values: [34, 58, 84],
          needs: "manifest",
          kit: "haul",
          effect: (e) =>
            "Once per shift, earn $" +
            e +
            " by unloading two different cargo types absent from your previous load. That previous load must also have held at least two types.",
        },
        {
          id: "slack",
          name: "Slack Line",
          branch: "Pilotage",
          prices: [820, 1370, 2190],
          values: [35, 50, 65],
          needs: "snub",
          kit: "rudder",
          effect: (e) =>
            "When the line snags, hold Brake and steer toward the stuck freight at low speed. Tension builds " +
            e +
            "% slower while you line up a way out.",
        },
        {
          id: "feather",
          name: "Feather Sheave",
          branch: "Deckwork",
          prices: [1050, 1810, 2860],
          values: [10, 16, 22],
          needs: "chalk",
          kit: "rudder",
          effect: (e) =>
            "On spring-post charts, hold Brake until the swing slows for a " +
            e +
            "% gentler cast. Change where the ebb takes your freight. Let the spring speed up again for full power.",
        },
        {
          id: "pansling",
          name: "Pan Slings",
          branch: "Heavy Haul",
          prices: [1120, 1920, 3100],
          values: [1, 2, 3],
          needs: "hawser",
          kit: "haul",
          effect: (e) =>
            "At Brine Kilns, cross the low-water shortcut with up to " +
            (2 + e) +
            " pieces if every piece is a crate or sack. Heavy types still use the normal two-piece limit.",
        },
        {
          id: "patch",
          name: "Dockside Patch",
          branch: "Pilotage",
          prices: [930, 1570, 2470],
          values: [5, 4, 3],
          needs: "fender",
          kit: "rudder",
          effect: (e) =>
            "Once per 90-second shift, if you’re down to one hull point, unload at home and hold Brake without steering for " +
            e +
            "s to regain one hull point. The tide keeps running.",
        },
        {
          id: "hip",
          name: "Hip Tow",
          branch: "Deckwork",
          prices: [790, 1390, 2270],
          values: [1, 2, 3],
          needs: "berth",
          kit: "rudder",
          effect: (e) =>
            "On a shift, stop with a single " +
            ["crate or sack", "crate, sack, drum or bell", "piece of any weight"][e - 1] +
            ". Lash carries it alongside: no swing, but a wider boat and no other pickups. Stop and Unlash to tow normally. Timber bundles are too long.",
        },
        {
          id: "leads",
          name: "Outbound Leads",
          branch: "Pilotage",
          prices: [490, 810, 1330],
          values: [3, 5, 8],
          needs: "slack",
          kit: "rudder",
          effect: (e) =>
            "On shifts, lay a numbered mark after each outward leg of about 100 chart units. Your last " +
            e +
            " marks stay visible until you unload. They record where you sailed, not a safe path for the tow.",
        },
        {
          id: "laybuoy",
          name: "Lay Buoy",
          branch: "Heavy Haul",
          prices: [660, 1110, 1790],
          values: [1, 2, 3],
          needs: "rack",
          kit: "haul",
          effect: (e) =>
            "On a shift, stop away from the quay with two or more pieces. Choose Stage tail to leave the last piece at a buoy. Keep up to " +
            e +
            " " +
            (1 === e ? "buoy" : "buoys") +
            " at once. Sail clear, then return for it; staged cargo earns nothing.",
        },
        {
          id: "almanac",
          name: "Boom Almanac",
          branch: "Deckwork",
          prices: [540, 890, 1470],
          values: [2, 4, 6],
          needs: "hook",
          kit: "haul",
          effect: (e) =>
            "In Boomtown Reach, stop within sight of a circling timber bundle. Read its drift " +
            e +
            "s ahead. When you move, the last sighted marks stay put and count down. You still have to intercept it.",
        },
        {
          id: "kedge",
          name: "Kedge Windlass",
          branch: "Deckwork",
          prices: [680, 1080, 1680],
          values: [65, 90, 120],
          needs: "hip",
          kit: "rudder",
          effect: (e) =>
            "On a shift, stop within " +
            e +
            " chart units of a marked buoy and choose Warp. The winch draws you toward it without turning your bow. Steer or brake to cast loose; rocks and your own tow still hurt.",
        },
        {
          id: "chafe",
          name: "Chafe Bell",
          branch: "Pilotage",
          prices: [240, 430, 670],
          values: [35, 55, 80],
          needs: "leads",
          kit: "rudder",
          effect: (e) =>
            "A closing tow gets a warning up to " +
            (e / 100).toFixed(2) +
            "s when a piece is on course to come too close to rock. Give the marked piece room. A stopped or opening gap stays silent.",
        },
        {
          id: "sternway",
          name: "Sternway Gear",
          branch: "Pilotage",
          prices: [570, 940, 1460],
          values: [30, 48, 66],
          needs: "chafe",
          kit: "rudder",
          effect: (e) =>
            "On a shift, stop and order Astern to back straight up to " +
            e +
            " chart units without swinging your bow. Steer or brake to stop early. Check behind you: rocks and your own tow still hurt.",
        },
        {
          id: "quarter",
          name: "Quarter Tackles",
          branch: "Deckwork",
          prices: [730, 1220, 1850],
          values: [4, 3.1, 2.4],
          needs: "kedge",
          kit: "rudder",
          effect: (e) =>
            "Stop outside the quay with one piece lashed alongside and clear water behind you. In " +
            e +
            "s the tackle walks it around your stern to the other side. The helm is held until it is made fast. Your boat is still just as wide.",
        },
        {
          id: "block",
          name: "Snatch Block",
          branch: "Deckwork",
          prices: [710, 1140, 1750],
          values: [28, 40, 52],
          needs: "quarter",
          kit: "rudder",
          effect: (e) =>
            "Stop with a trailing tow within " +
            e +
            " units of a chart buoy. Lead the rope through it, then steer away: the lead piece goes to the buoy instead of cutting straight across your turn. The block opens as it arrives. You can slip the line early. Wind in the long lead before rigging.",
        },
        {
          id: "backwind",
          name: "Backwind Pawl",
          branch: "Deckwork",
          prices: [730, 1190, 1830],
          values: [4.2, 3.2, 2.3],
          needs: "feather",
          kit: "rudder",
          effect: (e) =>
            "On spring-post charts, stay near the post and order a change of hand. In " +
            e +
            "s the swing runs the other way. The opposite tangent opens a different cast; the tide, jaws and cross-ebb stay the same. Once per catch.",
        },
        {
          id: "sweepoar",
          name: "Sweep Oar",
          branch: "Pilotage",
          prices: [510, 850, 1320],
          values: [23, 34, 45],
          needs: "sternway",
          kit: "rudder",
          effect: (e) =>
            "On a shift, get two or more pieces under way. Take the tail oar: your tug keeps its heading at half ahead for up to 5s. Left and right sweep the last piece up to " +
            e +
            "° to port or starboard. While you work the oar, loose freight passes unhooked. Brake takes back the helm.",
        },
        {
          id: "soundlead",
          name: "Sounding Lead",
          branch: "Pilotage",
          prices: [360, 650, 1040],
          values: [1, 2, 3],
          needs: "screw",
          kit: "rudder",
          effect: (e) =>
            "Bring a tow to the striped lead station on a shift. Lower the lead, follow the chalk lane, and stop at each cross. Take up to " +
            e +
            " " +
            (1 === e ? "reading" : "readings") +
            " for a $" +
            [26, 54, 86][e - 1] +
            " survey slip. Get the tagged freight home to collect; leaving the lane spoils an open book. One paid book per shift.",
        },
        {
          id: "buoyturn",
          name: "Breast Spring",
          branch: "Deckwork",
          prices: [655, 1040, 1610],
          values: [55, 90, 125],
          needs: "block",
          kit: "rudder",
          effect: (e) =>
            "On a shift, pass a buoy across your beam, one or two boat lengths off. Catch the spring to swing your tug up to " +
            e +
            "° around it. Slip when your bow points down the new reach; rocks, mud and your own tow still count.",
        },
        {
          id: "pilotladder",
          name: "Pilot Ladder",
          branch: "Pilotage",
          prices: [780, 1260, 1940],
          values: [3, 2.3, 1.7],
          needs: "soundlead",
          kit: "rudder",
          effect: (e) =>
            "Call the pilot launch before your first trip. With a paying tow and a clear deck, ring half-ahead and hold its striped right side for " +
            e +
            "s on a straight. Bring the pilot to your next home unload without a hit: one $68 fare per shift.",
        },
        {
          id: "ferrybridle",
          name: "Ferry Bridle",
          branch: "Pilotage",
          prices: [620, 990, 1530],
          values: [58, 75, 92],
          needs: "sweepoar",
          kit: "rudder",
          effect: (e) =>
            "Stop beside a striped ferry post on a shift and clip onto its wire. Aim diagonally against the current to slide sideways, up to " +
            e +
            " units/s in full stream. Brake holds the ring; slip anywhere. No pickups while clipped. A long tow still snags.",
        },
        {
          id: "checkguy",
          name: "Check Guy",
          branch: "Deckwork",
          prices: [540, 865, 1330],
          values: [150, 185, 220],
          needs: "backwind",
          kit: "rudder",
          effect: (e) =>
            "At the spring post, park to one side and belay the striped freight to your tug. A taut cast bends toward you but loses reach. Cast again to slip the guy; at " +
            e +
            " units it parts. No effect on a heavy collar cast.",
        },
        {
          id: "lugrig",
          name: "Standing Lug",
          branch: "Pilotage",
          prices: [645, 1040, 1610],
          values: [145, 160, 177],
          needs: "ferrybridle",
          kit: "rudder",
          effect: (e) =>
            "On a shift, stop and raise the tan sail. Across the wind it can drive a light tug at " +
            e +
            " chart units/s. Point into the wind and it flaps; sail diagonally to work to windward. The motor is off and the wind can set you onto rocks. Brake lowers it.",
        },
        {
          id: "rockstrop",
          name: "Rock Strop",
          branch: "Pilotage",
          prices: [490, 815, 1280],
          values: [75, 105, 140],
          needs: "slack",
          kit: "rudder",
          effect: (e) =>
            "Rig one trailing piece before a tight bend. No new pickups while rigged. If it snags, the tug holds still: steer left or right to walk the piece around the rock, up to " +
            e +
            "°. Find the clear side in 6.5s or the rope can still break. One caught snag per trip.",
        },
        {
          id: "beamscull",
          name: "Beam Scull",
          branch: "Pilotage",
          prices: [440, 750, 1160],
          values: [35, 49, 65],
          needs: "lugrig",
          kit: "rudder",
          effect: (e) =>
            "On a shift, stop away from the quay with at most two trailing pieces. Deploy the beam oar to move up to " +
            e +
            " units sideways without turning the bow. Push toward a painted arrow. The tow still swings and can hit the bank; no pickups until you stow or Brake.",
        },
        {
          id: "sluicekey",
          name: "Sluice Key",
          branch: "Pilotage",
          prices: [590, 995, 1540],
          values: [4.25, 5.75, 7.25],
          needs: "pilotladder",
          kit: "rudder",
          effect: (e) =>
            "In Needle Pass, stop in a gold wheel ring and wind for 1.35s. Cross the cut between the rails while its gate stays open for " +
            e +
            "s. Clear it with the whole tow, not just your tug. The timing and return to Eyelet Quay are yours.",
        },
        {
          id: "rollershoe",
          name: "Roller Shoe",
          branch: "Pilotage",
          prices: [580, 910, 1390],
          values: [28, 46, 66],
          needs: "beamscull",
          kit: "rudder",
          effect: (e) =>
            "At rest, rig rollers on one side for ten seconds. Brush a rock at a shallow angle on that side to coast around it up to " +
            e +
            "°. Brake slips the shoe. The wrong side or a head-on hit still dents you. One contact per unload.",
        },
        {
          id: "quantpole",
          name: "Quant Poles",
          branch: "Pilotage",
          prices: [630, 1010, 1575],
          values: [2, 3, 4],
          needs: "sluicekey",
          kit: "rudder",
          effect: (e) =>
            "When a long tow drags on Brine Kilns’ salt pan, stop facing your escape. Plant port then starboard on the marked beat to pole straight ahead, up to " +
            e +
            " strokes this shift. Wrong side, bad timing or deep water ends it; Brake stows.",
        },
        {
          id: "sorting",
          name: "Sorting Dogs",
          branch: "Deckwork",
          prices: [330, 580, 900],
          values: [1, 2, 3],
          needs: "almanac",
          kit: "haul",
          effect: (e) =>
            "At your home quay with an empty line, set up to " +
            e +
            " freight " +
            (1 === e ? "type" : "types") +
            " to pass without hooking. This leg only. No extra slots, values or reach. Unload to reopen every hook.",
        },
        {
          id: "cooper",
          name: "Cooper’s Bench",
          branch: "Heavy Haul",
          prices: [570, 970, 1530],
          values: [26, 54, 86],
          needs: "laybuoy",
          kit: "haul",
          effect: (e) =>
            "Stop beside a chart buoy with a plain crate and other dented freight. Break up the cheapest crate to restore at most $" +
            e +
            " of lost freight value. Takes 2.5s; the hull stays dented. Read the net change first.",
        },
        {
          id: "grapnel",
          name: "Grapnel Cast",
          branch: "Deckwork",
          prices: [520, 875, 1375],
          values: [59, 74, 91],
          needs: "hook",
          kit: "haul",
          effect: (e) =>
            "On a shift, stop in open water with an empty line. Point the bow at plain floating freight within " +
            e +
            " chart units and cast. Stay still to reel it to your hook. Rock, mud, wharf, and rejected freight stop a cast; timber and marked freight are hand-hooked.",
        },
        {
          id: "warrant",
          name: "Salvage Warrant",
          branch: "Heavy Haul",
          prices: [690, 1180, 1880],
          values: [35, 52, 72],
          needs: "bond",
          kit: "haul",
          effect: (e) =>
            "At the empty home quay at the start of a shift, choose the short or deep warrant. Bring its two marked pieces home alone, one at a time in order, without hull damage. Earn $" +
            e +
            " or $" +
            (e + 35) +
            " on the second signed unload. The slip lists both deadlines.",
        },
        {
          id: "cradle",
          name: "Deck Cradle",
          branch: "Heavy Haul",
          prices: [620, 1e3, 1560],
          values: [3.6, 2.9, 2.2],
          needs: "cooper",
          kit: "haul",
          effect: (e) =>
            "Stop beside a chart buoy with just one crate or sack. In " +
            e +
            "s, move it onto your deck so it no longer trails. It still counts toward tow weight, slots and dents. Bring it back to unload.",
        },
        {
          id: "drumline",
          name: "Pay-out Drum",
          branch: "Heavy Haul",
          prices: [480, 810, 1250],
          values: [18, 27, 36],
          needs: "pansling",
          kit: "haul",
          effect: (e) =>
            "Stop with cargo in open water. In 1.2s, pay out " +
            e +
            " extra units on the first rope, or take them back in. The long lead lets you turn away before the cargo moves, but needs more clearance on the return. Unloading resets it.",
        },
        {
          id: "keeper",
          name: "Hook Keeper",
          branch: "Deckwork",
          prices: [590, 980, 1510],
          values: [1.25, 0.95, 0.65],
          needs: "grapnel",
          kit: "haul",
          effect: (e) =>
            "At the quay with an empty tow, choose hand hooks for this trip. Automatic grabs and Grapnel stay off. Stop by one piece to hook it in " +
            e +
            "s at normal range. Unloading opens the hooks again.",
        },
        {
          id: "tongs",
          name: "Frame Tongs",
          branch: "Deckwork",
          prices: [690, 1180, 1790],
          values: [3, 4, 5],
          needs: "hip",
          kit: "haul",
          effect: (e) =>
            "Stop beside a chart buoy with a bell on your line. Take 2s to strip its outer frame for " +
            e +
            " more units of side clearance. The buyer deducts 20% of the stamped price; same weight and tow slot. The bench cannot put the frame back.",
        },
        {
          id: "shunt",
          name: "Shunting Tackle",
          branch: "Heavy Haul",
          prices: [450, 745, 1170],
          values: [3.6, 2.8, 2],
          needs: "drumline",
          kit: "haul",
          effect: (e) =>
            "At a chart buoy, stop with two clear trailing pieces. Take " +
            e +
            "s to walk the last two past each other. Put a chosen piece last without releasing it. If you know Lay Buoy, you can stage it there. Both keep their weight, value and tow slot.",
        },
        {
          id: "collar",
          name: "Chute Collar",
          branch: "Deckwork",
          prices: [580, 920, 1440],
          values: [3.1, 2.4, 1.7],
          needs: "keeper",
          kit: "haul",
          effect: (e) =>
            "At the mill or the Elbow, land the marked cast first. Bring the indicated heavy piece alone to the spring post and stop. Fit its collar in " +
            e +
            "s for one shorter cast. Hit the receiver for a second ticket; miss and the loose freight loses 22% of its value, rounded up. Tickets still need a dock.",
        },
        {
          id: "crossbeam",
          name: "Crossbeam",
          branch: "Heavy Haul",
          prices: [590, 930, 1410],
          values: [3.25, 2.45, 1.75],
          needs: "shunt",
          kit: "haul",
          effect: (e) =>
            "Stop by a chart buoy with two plain crates or sacks. Take " +
            e +
            "s to tow them abreast. The load is shorter but wider, and hooks stay shut. In clear water, stop to put them back in line.",
        },
        {
          id: "handoff",
          name: "Buoy Handoff",
          branch: "Deckwork",
          prices: [670, 1070, 1680],
          values: [2, 3, 4],
          needs: "tongs",
          kit: "haul",
          effect: (e) =>
            "Once per shift, moor a clear " +
            (2 === e ? "two-piece" : "two-to-" + e + "-piece") +
            " tow beside a chart buoy. Sail well clear, come back empty and rehook either end. Taking the far end reverses the order. No money until you bring it home.",
        },
        {
          id: "pushfork",
          name: "Pusher Fork",
          branch: "Heavy Haul",
          prices: [580, 975, 1480],
          values: [2.65, 1.95, 1.25],
          needs: "crossbeam",
          kit: "haul",
          effect: (e) =>
            "With an empty line, stop just short of a loose drum, bell or motor ahead of the bow. Or fit it to one already there. Fit the fork in " +
            e +
            "s. Push ahead slowly with no trailing swing; the freight leads every turn, can hit the bank, and keeps the other hooks shut. Stop to put it back on the line.",
        },
        {
          id: "cutcleat",
          name: "Cutaway Cleat",
          branch: "Deckwork",
          prices: [495, 825, 1290],
          values: [1, 2, 3],
          needs: "handoff",
          kit: "haul",
          effect: (e) =>
            "Once per shift, slip up to " +
            e +
            " rear " +
            (1 === e ? "piece" : "pieces") +
            " from a strained line in open water. Keep the leading freight. Each released piece loses 15% of its value, rounded up, stays where it was, and must be picked up again after you sail clear.",
        },
        {
          id: "liftbag",
          name: "Lift Bag",
          branch: "Heavy Haul",
          prices: [715, 1090, 1630],
          values: [14, 17, 20],
          needs: "pushfork",
          kit: "haul",
          effect: (e) =>
            "At Brine Kilns, stop just before low water with one heavy piece in a light Pan Slings tow. Fit an air bag in 2.2s, once per shift. Cross at up to 66 with " +
            e +
            " seconds of air in the pan. The bag makes that freight wider and closes the hooks. Wait too long and the tow drags again.",
        },
        {
          id: "skimnet",
          name: "Skim Net",
          branch: "Deckwork",
          prices: [590, 975, 1450],
          values: [16, 22, 28],
          needs: "collar",
          kit: "haul",
          effect: (e) =>
            "On a shift, stop with an empty tow and swing a " +
            e +
            "-unit-radius net out on either side. Sweep up to two real crates or sacks while moving slowly; other hooks stay shut. The wide mouth can snag a bank, hit the hull and spoil the cast. One deployment per trip.",
        },
        {
          id: "boombrake",
          name: "Boom Brake",
          branch: "Deckwork",
          prices: [475, 795, 1250],
          values: [5, 7, 9],
          needs: "skimnet",
          kit: "haul",
          effect: (e) =>
            "In Boomtown Reach, stop empty at a striped winch as its timber passes within rope range. Rig for one second to slow that real bundle for up to " +
            e +
            "s. Leave the winch, intercept it yourself, and tow it home. One throw per shift; rock can cut it early.",
        },
        {
          id: "highline",
          name: "Highline Derrick",
          branch: "Heavy Haul",
          prices: [625, 1025, 1560],
          values: [5.6, 4.6, 3.6],
          needs: "liftbag",
          kit: "haul",
          effect: (e) =>
            "At a Lantern Narrows derrick ring, stop with two or more clear pieces. Send only the tail across the rocks on the wire in " +
            e +
            "s after 1.4s of rigging. Take your tug and remaining load through the ordinary gap and rehook it at the far ring. One lift per shift; no money until you unload.",
        },
        {
          id: "stormdrogue",
          name: "Storm Drogue",
          branch: "Heavy Haul",
          prices: [550, 890, 1370],
          values: [3.5, 4.6, 5.7],
          needs: "highline",
          kit: "haul",
          effect: (e) =>
            "Cable Sound only. Stop near a bend with two or more clear pieces. Set a drag cone behind the last piece for " +
            e +
            " seconds. Ease around the bend; Brake to recover. Pulling too hard can part the line. Once per shift. No pickups while set.",
        },
        {
          id: "quayrudder",
          name: "Quay Rudder",
          branch: "Pilotage",
          prices: [355, 615, 960],
          values: [18, 28, 38],
          needs: "pilot",
          kit: "rudder",
          effect: (e) =>
            "With two or more pieces, hold Brake and steer at low speed within 65 units of a dock circle. Turn " +
            e +
            "% tighter. The tow can still swing into you.",
        },
        {
          id: "gatebalance",
          name: "Sluice Counterweight",
          branch: "Pilotage",
          prices: [425, 690, 1080],
          values: [0.18, 0.3, 0.42],
          needs: "sluicekey",
          kit: "rudder",
          effect: (e) =>
            "At Needle Pass, stop facing directly toward a sluice before winding the wheel. Wind " +
            e +
            "s faster. The gate does not stay open longer.",
        },
        {
          id: "gatheringwinch",
          name: "Gathering Winch",
          branch: "Heavy Haul",
          prices: [490, 800, 1240],
          values: [3, 5, 7],
          needs: "hawser",
          kit: "haul",
          effect: (e) =>
            "With at least three pieces on an ordinary tow, stop steering and hold Brake. Gather up to " +
            e +
            " units of slack at each rear link; the lead stays long. Let go to pay out. Keep the line clear of rock.",
        },
        {
          id: "panshoes",
          name: "Low-Water Shoes",
          branch: "Heavy Haul",
          prices: [460, 750, 1160],
          values: [5, 9, 13],
          needs: "pansling",
          kit: "haul",
          effect: (e) =>
            "On Brine Kilns, bring one dense piece and one to three light crates or sacks through a drying pan. Keep " +
            (30 + e) +
            "% of normal thrust instead of 30%. No help with a second dense piece or an overloaded tow.",
        },
        {
          id: "releasesight",
          name: "Release Sight",
          branch: "Deckwork",
          prices: [430, 705, 1090],
          values: [0.43, 0.52, 0.61],
          needs: "feather",
          kit: "rudder",
          effect: (e) =>
            "Hold Brake while a striped piece is on a spring post. See " +
            e +
            "s of its straight release heading instead of 0.32s. Neither release power nor receiver size changes.",
        },
        {
          id: "quickhandoff",
          name: "Quick Handoff",
          branch: "Deckwork",
          prices: [410, 685, 1050],
          values: [0.24, 0.39, 0.54],
          needs: "handoff",
          kit: "haul",
          effect: (e) =>
            "When retrieving a moored tow, stop with its chosen end almost exactly astern. Rehook it " +
            e +
            "s faster. Choose either end; mooring takes the usual time.",
        },
      ].map((e) => Object.freeze({ ...e, prices: Object.freeze(e.prices), values: Object.freeze(e.values) })),
    ),
    I = (e) => N.find((t) => t.id === e),
    q = (e, t) => {
      const n = e?.skills?.[t.id];
      return Number.isInteger(n) && n >= 1 && n <= t.values.length ? n : 0;
    };
  function F(e) {
    const t = {};
    for (const n of N) {
      const r = q(e, n);
      r && (t[n.id] = r);
    }
    const n = {};
    if ((Object.keys(t).length && (n.skills = t), H.includes(e.skillPath))) n.skillPath = e.skillPath;
    else {
      let e = 0;
      for (const r of H) {
        const a = N.reduce((e, n) => e + ((n.branch === r && t[n.id]) || 0), 0);
        a > e && ((n.skillPath = r), (e = a));
      }
    }
    return n;
  }
  const E = (e, t) => "Shared Basics" === e.branch || e.branch === t?.skillPath;
  function j(e) {
    const t = B(e?.purse);
    return Object.freeze(
      N.map((n) => {
        const r = q(e, n),
          a = n.prices.length,
          o = n.prices[r] ?? null,
          i = n.needs ? I(n.needs).name + " II + " + g[n.kit].name : "",
          s = [];
        !r && n.needs && q(e, I(n.needs)) < 2 && s.push(I(n.needs).name + " II"),
          n.kit && !e?.owned?.includes(n.kit) && s.push(g[n.kit].name);
        const l = E(n, e),
          d = l
            ? s.length
              ? "Needs " + s.join(" + ") + "."
              : ""
            : "Fit " + n.branch + " to train or use this skill.";
        return Object.freeze({
          id: n.id,
          name: n.name,
          branch: n.branch,
          rank: r,
          maxRank: a,
          nextPrice: o,
          needs: n.needs || null,
          active: l && r > 0,
          reserve: !l && r > 0,
          fitted: l,
          requirements: i,
          lockedReason: d,
          canBuy: null !== o && !d && t >= o,
          shortfall: null !== o ? Math.max(0, o - t) : 0,
          currentEffect: r ? n.effect(n.values[r - 1]) : "",
          nextEffect: r < a ? n.effect(n.values[r]) : "",
        });
      }),
    );
  }
  function D(e) {
    const t = Zt(e, "rollershoe");
    if (!t || !e.map.expedition || "run" !== e.phase) return null;
    const n = e.rollerShoe;
    return n
      ? { mode: n.mode, side: n.side, arc: t, left: n.left, clock: n.clock }
      : !K(e) ||
          e.scullSet ||
          e.sluiceCrank ||
          e.quantRig ||
          e.rollerUsed ||
          e.cargo.length > 2 ||
          e.b.speed > 7 ||
          e.map.docks.some((t) => c(t, e.b) < t.r + 16)
        ? null
        : e.map.rocks.some(([t, n, r]) => r >= 19 && Math.hypot(e.b.x - t, e.b.y - n) <= r + 153)
          ? { mode: "offer", arc: t }
          : null;
  }
  function U(e, t) {
    return !!e.rollerShoe && (delete e.rollerShoe, tn(e, "rollerSlip", { why: t }), !0);
  }
  function z(e) {
    const t = Zt(e, "quantpole");
    if (!t || !e.map.pan || "run" !== e.phase) return null;
    if (e.quantRig) {
      const n = e.quantRig;
      return {
        mode: "work",
        count: t,
        left: n.left,
        side: n.side,
        beat: n.beat,
        drive: n.drive,
        release: !n.neutral,
      };
    }
    return !K(e) ||
      e.scullSet ||
      e.sluiceCrank ||
      e.rollerShoe ||
      e.quantUsed ||
      e.liftBag ||
      e.liftWork ||
      e.b.speed > 7 ||
      !mn(e.map.pan, e.b) ||
      !kn(e)?.held
      ? null
      : { mode: "offer", count: t };
  }
  function G(e, t) {
    return (
      !!e.quantRig &&
      (delete e.quantRig,
      (e.b.speed = 0),
      "hand" !== t && "brake" !== t && (e.poleNeutral = !0),
      tn(e, "quantEnd", { why: t }),
      !0)
    );
  }
  function K(e) {
    return (
      "run" === e.phase &&
      e.map.expedition &&
      !Re(e) &&
      !e.sweepRun &&
      !e.soundingRun &&
      !e.turnRun &&
      !e.packetOrder &&
      !e.packetWatch?.aboard &&
      e.cargo.every((e) => !e.marked && !e.timber && !e.cradled && !e.warned && (e.snag || 0) < 0.02)
    );
  }
  function $(e) {
    const t = Zt(e, "beamscull");
    if (!t || "run" !== e.phase || !e.map.expedition) return null;
    if (e.scullSet) {
      const n = e.scullSet;
      return { mode: "work", reach: t, left: n.left, seconds: n.clock, a: n.a, stroke: n.stroke };
    }
    return !K(e) ||
      e.b.speed > 7 ||
      e.cargo.length > 2 ||
      e.t + 1.5 >= e.map.round ||
      e.map.docks.some((t) => c(e.b, t) < t.r + 10)
      ? null
      : { mode: "offer", reach: t, a: e.b.a };
  }
  function Y(e, t) {
    return (
      !!e.scullSet &&
      (delete e.scullSet,
      (e.b.speed = 0),
      "hand" !== t && "brake" !== t && (e.scullNeutral = !0),
      tn(e, "scullStow", { why: t }),
      !0)
    );
  }
  const Q = Object.freeze([
      Object.freeze({ id: "west", name: "Mending sluice", index: 3, x: 673, y: 565, half: 33, lever: 73 }),
      Object.freeze({ id: "east", name: "Foundry sluice", index: 10, x: 920, y: 565, half: 33, lever: 69 }),
    ]),
    J = 1.35,
    _ = (e) => "needle" === e.map.id && Zt(e, "sluicekey") > 0;
  function X(e) {
    return _(e)
      ? Q.map((t) => {
          const n = e.sluiceOpen?.[t.id],
            r = n ? Math.max(0, n.until - e.t) : 0,
            a =
              e.sluiceCrank?.id === t.id
                ? "crank"
                : n
                  ? r > 1e-7
                    ? "open"
                    : "closing"
                  : e.sluiceResetAt?.[t.id] > e.t
                    ? "reset"
                    : "shut";
          return {
            ...t,
            clock: r,
            phase: a,
            work: "crank" === a ? e.sluiceCrank.left : 0,
            workDuration: ("crank" === a && e.sluiceCrank.seconds) || J,
          };
        })
      : [];
  }
  function V(e) {
    if (!_(e) || "run" !== e.phase) return null;
    if (e.sluiceCrank) {
      const t = e.sluiceCrank;
      return {
        mode: "crank",
        gate: Q.find((e) => e.id === t.id),
        left: t.left,
        detail: "Hold still while the gate winds up. Steering or Brake lets go.",
      };
    }
    const t = X(e)
      .filter((t) => Math.abs(e.b.x - t.x) < t.lever + 53 && Math.abs(e.b.y - t.y) < 69)
      .sort((t, n) => Math.abs(t.x - e.b.x) - Math.abs(n.x - e.b.x))[0];
    if (!t) return null;
    if ("open" === t.phase || "closing" === t.phase)
      return {
        mode: t.phase,
        gate: t,
        left: t.clock,
        detail: "Keep the tug and the whole tow between the white rails.",
      };
    const n = ((e, t) => ({ x: e.x + t * e.lever, y: e.y }))(t, e.b.x < t.x ? -1 : 1),
      r = c(e.b, n) <= 19,
      a = Zt(e, "sluicekey"),
      o = u(t.x - e.b.x, t.y - e.b.y),
      i = Math.abs(h(e.b.a, o)) <= Math.PI / 7 ? Zt(e, "gatebalance") : 0,
      s = Math.round(100 * (J - i)) / 100,
      l = "shut" === t.phase && r && e.b.speed <= 7 && K(e) && e.t + s + 0.35 < e.map.round;
    return {
      mode: "offer",
      gate: t,
      point: n,
      seconds: a,
      ready: l,
      work: s,
      detail:
        "reset" === t.phase
          ? "Let the gate settle before trying again."
          : r
            ? e.b.speed > 7
              ? "Stop beside the gold wheel."
              : K(e)
                ? l
                  ? "Wind for " + s + "s, then the gate stays open " + a + "s. Clear it with all your freight."
                  : "Too little tide to wind this gate."
                : "Put away the other gear and clear the tow."
            : "Stop inside a gold wheel ring at the mouth.",
    };
  }
  function Z(e, t) {
    return (_(e) && t && Q.find((n) => e.map.rocks[n.index] === t)) || null;
  }
  function ee(e, t, n) {
    return _(e)
      ? e.map.rocks.find((r, a) => {
          const [o, i, s] = r;
          if (Math.hypot(t.x - o, t.y - i) >= s + n) return !1;
          const l = Q.find((e) => e.index === a);
          return (
            !l || Math.abs(t.y - l.y) > l.half - n || (!e.sluiceOpen?.[l.id] && Math.abs(t.x - l.x) < n + 3)
          );
        })
      : fn(e.map, t, n);
  }
  const te = Object.freeze({
    bellmouth: 1.36,
    ember: -1.2,
    gaslight: 1.7,
    aurora: -1.1,
    glacier: -0.8,
    cinder: 1.25,
    cable: -Math.PI / 2,
    boom: -2.65,
    brine: -0.35,
    needle: 0.95,
    lantern: 2.15,
  });
  function ne(e) {
    const t = te[e.map.id],
      n = Math.abs(h(e.b.a, t + Math.PI)),
      r = (180 * n) / Math.PI,
      a = [
        [0, 0.015],
        [33, 0.025],
        [51, 0.39],
        [68, 0.8],
        [92, 1],
        [117, 0.93],
        [147, 0.69],
        [180, 0.52],
      ];
    let o = 1;
    for (; o < a.length - 1 && r > a[o][0]; ) o++;
    const [i, s] = a[o - 1],
      [l, c] = a[o];
    return {
      down: t,
      off: n,
      deg: r,
      fill: s + (c - s) * d((r - i) / (l - i), 0, 1),
      word: r < 37 ? "Luffing" : r < 66 ? "Close hauled" : r < 135 ? "On a reach" : "Running downwind",
      drift: 4 + 7 * Math.sin(n) ** 2,
      side: Math.sin(t - e.b.a) >= 0 ? 1 : -1,
    };
  }
  validateWaterlineMaps();
  function re(e) {
    const t = Zt(e, "lugrig");
    return t && Number.isFinite(te[e.map.id]) && e.map.expedition && "run" === e.phase
      ? e.lugUp
        ? { up: !0, pace: t, ...ne(e) }
        : void 0 !== e.stropArmed ||
            e.stropOn ||
            e.sweepRun ||
            e.soundingRun ||
            Re(e) ||
            e.packetOrder ||
            e.turnRun ||
            e.t + 2 >= e.map.round ||
            e.b.speed > 7 ||
            e.cargo.some((e) => e.cradled || e.warned || (e.snag || 0) > 0.02)
          ? null
          : { up: !1, pace: t, ...ne(e) }
      : null;
  }
  function ae(e, t) {
    return !!e.lugUp && (delete e.lugUp, tn(e, "lugDown", { why: t }), !0);
  }
  function oe(e) {
    const t = Zt(e, "rockstrop");
    if (!t || "run" !== e.phase || !e.map.expedition) return null;
    if (e.stropOn) return { mode: "working", degrees: t, left: e.stropOn.left, arc: e.stropOn.arc };
    if (void 0 !== e.stropArmed) return { mode: "armed", degrees: t };
    const n = e.cargo[0];
    return e.stropSpent ||
      e.lugUp ||
      e.sweepRun ||
      e.soundingRun ||
      e.turnRun ||
      e.packetOrder ||
      Re(e) ||
      1 !== e.cargo.length ||
      n.warned ||
      n.cradled ||
      n.marked ||
      n.timber ||
      e.map.docks.some((t) => c(e.b, t) <= t.r + 8)
      ? null
      : { mode: "offer", degrees: t };
  }
  function ie(e, t) {
    if (void 0 === e.stropArmed && !e.stropOn) return !1;
    const n = e.cargo[0],
      r = e.stropOn;
    return (
      r &&
        n?.id === r.id &&
        ((n.snag = "clear" === t ? 0 : Math.max(n.snag || 0, 0.23)), (n.warned = "clear" !== t)),
      delete e.stropOn,
      delete e.stropArmed,
      tn(e, "stropOff", { why: t }),
      !0
    );
  }
  function se(e, t, n, r, a) {
    if (e.stropArmed !== t.id || !Array.isArray(n) || 1 !== e.cargo.length) return !1;
    const [o, i, s] = n,
      l = Math.hypot(r - o, a - i);
    if (l < s + 0.77 * t.r - 0.05 || l > s + 0.77 * t.r + 8 || c(e.b, { x: r, y: a }) > 144) return !1;
    const d = Math.atan2(a - i, r - o);
    return (
      (e.stropOn = {
        id: t.id,
        x: o,
        y: i,
        r: l,
        neutral: !1,
        rock: e.map.rocks.indexOf(n),
        a: d,
        arc: (Zt(e, "rockstrop") * Math.PI) / 180,
        left: 6.5,
      }),
      (e.stropSpent = !0),
      delete e.stropArmed,
      (e.b.speed = 0),
      (t.x = r),
      (t.y = a),
      tn(e, "stropTight"),
      !0
    );
  }
  const le = (e) =>
    e.cradleWork ||
    e.drumWork ||
    e.handWork ||
    e.tongsWork ||
    e.shuntWork ||
    e.collarJob ||
    e.beamWork ||
    e.handoffWork ||
    e.forkWork ||
    e.liftWork ||
    e.boomBrakeRig ||
    e.highlineRig ||
    e.drogueRig;
  function de(e) {
    if (Ue(e)) return null;
    const t = Zt(e, "sorting");
    if (le(e) || e.snatchBlock || e.quarterWork || e.sternLeft || !t || !e.map.expedition || "run" !== e.phase)
      return null;
    const n = e.passKinds || [],
      r = c(e.b, e.map.docks[0]) < e.map.docks[0].r;
    return { limit: t, passed: n.slice(), editable: r && !e.cargo.length && e.b.speed <= 7 };
  } /* Waterline rules: deterministic cargo clearances and gear-aware warrant plans.
   Prefer actual chart data, never a guessed position or a patch to the cargo's identity. */
  const waterlineRoutes = new WeakMap();
  const waterlineOffers = new WeakMap();
  const preferredWarrants = Object.freeze({
    cable: [
      [0, 1],
      [2, 4],
    ],
    boom: [
      [0, 1],
      [2, 7],
    ],
    brine: [
      [0, 1],
      [2, 7],
    ],
    needle: [
      [0, 1],
      [3, 5],
    ],
    lantern: [
      [0, 1],
      [2, 5],
    ],
  });

  function waterlineFreightPool(map, id, location) {
    if (!map.core) return true;
    const { x, y, rx, ry } = map.coreArea;
    return map.core.includes(id) === Math.hypot((location.x - x) / rx, (location.y - y) / ry) < 1;
  }
  function waterlineClear(map, location, radius) {
    return (
      !(map.buoys || []).some(([x, y]) => Math.hypot(location.x - x, location.y - y) < radius + 23) &&
      !(map.eddies || []).some(
        ({ x, y, rx, ry }) =>
          // Multiplying by the smaller ellipse radius gives a conservative lower bound
          // on real distance to the curve, so a falling tide cannot overlap ordinary freight.
          Math.abs(Math.hypot((location.x - x) / rx, (location.y - y) / ry) - 1) * Math.min(rx, ry) <
          radius * 2 + 6,
      )
    );
  }

  function validateWaterlineMaps() {
    const fail = (name, message) => {
      throw new Error("Towline map " + name + ": " + message);
    };
    for (const [id, map] of Object.entries(s)) {
      const validNumbers = (...n) => n.every(Number.isFinite);
      const inBounds = (x, y, r = 0) =>
        validNumbers(x, y, r) && x >= r && x <= map.w - r && y >= r && y <= map.h - r;
      if (id !== map.id || !map.name || !validNumbers(map.w, map.h) || map.w < 100 || map.h < 100)
        fail(id, "invalid identity or chart size");
      if (!map.docks.length || !inBounds(map.spawn.x, map.spawn.y, 19) || !Number.isFinite(map.spawn.a))
        fail(id, "invalid spawning berth");
      if (
        map.docks.some(
          (dock) =>
            !dock.id ||
            !dock.name ||
            !inBounds(dock.x, dock.y) ||
            dock.r <= 0 ||
            !Number.isFinite(dock.r) ||
            !["west", "east"].includes(dock.side),
        ) ||
        new Set(map.docks.map((dock) => dock.id)).size !== map.docks.length
      )
        fail(id, "invalid or duplicate quay");
      if (map.rocks.some(([x, y, r]) => !inBounds(x, y) || !Number.isFinite(r) || r <= 0))
        fail(id, "invalid rock geometry");
      const fixed = new Set((map.eddies || []).map((eddy) => eddy.id));
      if (map.sling) fixed.add(map.sling.markedId);
      if (id === "gale") fixed.add(0);
      if (
        map.salvage.some(
          ([x, y, value, kind], i) =>
            !p[kind] ||
            !inBounds(x, y, p[kind]) ||
            !Number.isSafeInteger(value) ||
            value <= 0 ||
            (!fixed.has(i) && !waterlineClear(map, { x, y }, Math.max(...Object.values(p)))),
        )
      )
        fail(id, "salvage outside playable water or the marked lane");
      if (
        map.core &&
        (!map.coreArea ||
          !validNumbers(map.coreArea.x, map.coreArea.y, map.coreArea.rx, map.coreArea.ry) ||
          map.coreArea.rx <= 0 ||
          map.coreArea.ry <= 0 ||
          new Set(map.core).size !== map.core.length ||
          map.core.some((id) => !map.salvage[id]) ||
          map.salvage.some(([x, y], id) => !waterlineFreightPool(map, id, { x, y })))
      )
        fail(id, "invalid sheltered freight pool");
      if ((map.buoys || []).some(([x, y]) => !inBounds(x, y))) fail(id, "invalid buoy");
      for (const eddy of map.eddies || [])
        if (
          !map.salvage[eddy.id] ||
          !validNumbers(eddy.x, eddy.y, eddy.rx, eddy.ry, eddy.period, eddy.phase) ||
          eddy.rx <= 0 ||
          eddy.ry <= 0 ||
          eddy.period <= 0 ||
          !inBounds(eddy.x - eddy.rx, eddy.y - eddy.ry) ||
          !inBounds(eddy.x + eddy.rx, eddy.y + eddy.ry)
        )
          fail(id, "invalid drifting-freight orbit");
      if (map.expedition && (!Number.isFinite(map.round) || map.round <= 30 || !Number.isFinite(te[id])))
        fail(id, "timed map needs a shift duration and sailing wind");
    }
  }

  // Dijkstra chart distances around static obstacles, cached once per harbour.
  // One short trailing piece is used for warrants. Add turning room to the widest
  // freight radius and a half diagonal of one cell, keeping the whole line segment
  // clear. Do not cut diagonally through corners. The grid is static; no extra work
  // for every draw frame or repeat run.
  function waterlinePlanner(map) {
    if (waterlineRoutes.has(map)) return waterlineRoutes.get(map);
    const step = 12,
      clearance = 34,
      nx = Math.floor(map.w / step) + 1,
      ny = Math.floor(map.h / step) + 1;
    const costs = new Float64Array(nx * ny).fill(Infinity);
    const blocked = new Uint8Array(costs.length);
    const home = map.docks[0],
      pos = (j) => ({ x: (j % nx) * step, y: Math.floor(j / nx) * step });
    for (let j = 0; j < costs.length; j++) {
      const x = (j % nx) * step,
        y = Math.floor(j / nx) * step;
      blocked[j] =
        x < clearance ||
        y < clearance ||
        x > map.w - clearance ||
        y > map.h - clearance ||
        map.rocks.some(([rx, ry, r]) => (x - rx) ** 2 + (y - ry) ** 2 < (r + clearance) ** 2);
    }
    const heap = [];
    function offer(j, cost) {
      if (cost >= costs[j]) return;
      costs[j] = cost;
      let n = heap.length;
      while (n > 0) {
        const parent = (n - 1) >> 1;
        if (heap[parent].cost <= cost) break;
        heap[n] = heap[parent];
        n = parent;
      }
      heap[n] = { j, cost };
    }
    function take() {
      const head = heap[0],
        last = heap.pop();
      if (heap.length) {
        let n = 0;
        while (2 * n + 1 < heap.length) {
          const l = 2 * n + 1,
            r = l + 1,
            k = r < heap.length && heap[r].cost < heap[l].cost ? r : l;
          if (last.cost <= heap[k].cost) break;
          heap[n] = heap[k];
          n = k;
        }
        heap[n] = last;
      }
      return head;
    }
    for (let j = 0; j < costs.length; j++) if (!blocked[j] && c(home, pos(j)) <= home.r * 0.73) offer(j, 0);
    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ];
    while (heap.length) {
      const { j, cost } = take();
      if (cost !== costs[j]) continue;
      const px = j % nx,
        py = (j / nx) | 0;
      for (const [dx, dy] of dirs) {
        const ax = px + dx,
          ay = py + dy,
          k = ay * nx + ax;
        if (
          ax < 0 ||
          ay < 0 ||
          ax >= nx ||
          ay >= ny ||
          blocked[k] ||
          (dx && dy && (blocked[j + dx] || blocked[j + dy * nx]))
        )
          continue;
        if (cost + step >= costs[k]) continue;
        offer(k, cost + step * (dx && dy ? Math.SQRT2 : 1));
      }
    }
    function toFreight(piece, reach) {
      const bounds = reach - 0.5;
      let min = Infinity;
      for (
        let yy = Math.max(0, Math.ceil((piece.y - bounds) / step));
        yy <= Math.min(ny - 1, Math.floor((piece.y + bounds) / step));
        yy++
      )
        for (
          let xx = Math.max(0, Math.ceil((piece.x - bounds) / step));
          xx <= Math.min(nx - 1, Math.floor((piece.x + bounds) / step));
          xx++
        ) {
          const j = yy * nx + xx,
            q = pos(j);
          if (costs[j] >= min || c(q, piece) > bounds || !Qt(map, q, piece, piece.r * 0.82)) continue;
          min = costs[j];
        }
      return min;
    }
    waterlineRoutes.set(map, toFreight);
    return toFreight;
  }
  function waterlineWarrants(run, fee) {
    const old = waterlineOffers.get(run);
    if (old) return old;
    const map = run.map,
      base = s[map.id],
      home = map.docks[0],
      kit = g[run.kit],
      speed = (kit?.speed || 1) * 124;
    // Charge each leg for slowing with one crate, turning and accelerating. Use a
    // slack allowance beyond the obstacle-aware estimate, including time at the quay.
    const estimate = waterlinePlanner(base || map),
      buffer = 11;
    const items = run.floats.filter((q) => !q.eddy && !q.timber && !q.marked && !q.staged && !q.cutAway);
    const timings = items.map((piece) => {
      const length = estimate(piece, piece.r + 19 + Zt(run, "hook"));
      return 4.5 + (length * (2 + (kit?.speedDrag || 0.16))) / speed;
    });
    const pairs = [];
    for (let i = 0; i < items.length; i++)
      for (let j = i + 1; j < items.length; j++) {
        const time = timings[i] + timings[j];
        if (!Number.isFinite(time) || time + buffer + 9 > map.round - 2) continue;
        const cargo = [items[i], items[j]].map(({ id, x, y, v, kind }) => ({ id, x, y, v, kind }));
        pairs.push({ time, cargo, ids: cargo.map((q) => q.id) });
      }
    const matches = (a, b) => b && a.ids.every((id) => b.includes(id));
    const prefers = preferredWarrants[map.id] || [];
    const quality = (pair, target, slot) =>
      Math.abs(pair.time - target) - (matches(pair, prefers[slot]) ? 4 : 0);
    pairs.sort((a, b) => quality(a, 16, 0) - quality(b, 16, 0));
    let selected = null;
    for (const first of pairs) {
      if (first.time > 29) continue;
      const others = pairs.filter(
        (pair) => pair.time >= first.time + 6 && !pair.ids.some((id) => first.ids.includes(id)),
      );
      if (!others.length) continue;
      others.sort((a, b) => quality(a, 37, 1) - quality(b, 37, 1));
      selected = [first, others[0]];
      break;
    }
    if (!selected) return null;
    const bonus = fee === 72 ? 10 : fee === 52 ? 5 : 0;
    const terms = selected.map(({ ids, cargo, time }, slot) => ({
      ids,
      cargo,
      name: slot ? "Deep" : "Short",
      fee: fee + 35 * slot,
      due: Math.min(map.round - 2, Math.max((slot ? 48 : 28) + bonus, Math.ceil(9 + time + buffer))),
    }));
    waterlineOffers.set(run, terms);
    return terms;
  }
  function ue(run) {
    const fee = Zt(run, "warrant");
    if (!fee || !run.map.expedition || run.phase !== "run") return null;
    const plan = run.warrant;
    if (plan) {
      const choice = plan.plan;
      if (!choice) return null;
      return {
        ...choice,
        step: plan.stage,
        editable: false,
        failed: plan.failed || run.hull < 3 || run.t >= choice.due,
        paid: plan.stage === 2,
      };
    }
    const editable =
      run.t < 9 &&
      !le(run) &&
      !run.sternLeft &&
      !run.quarterWork &&
      !run.kedgeLine &&
      !run.benchWork &&
      !run.grapnelLine &&
      !run.trips &&
      run.hull === 3 &&
      !run.cargo.length &&
      run.b.speed <= 7 &&
      c(run.b, run.map.docks[0]) < run.map.docks[0].r;
    if (!editable) return null;
    const terms = waterlineWarrants(run, fee);
    return terms ? { terms, editable } : null;
  }

  function he(e) {
    if (!e.map.expedition || "run" !== e.phase) return null;
    let t = null;
    for (const [n, r] of e.map.buoys || []) {
      const a = Math.hypot(e.b.x - n, e.b.y - r);
      (!t || a < t.d) && (t = { x: n, y: r, d: a });
    }
    return t;
  }
  function pe(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    if (e.sweepRun || e.soundingRun) return null;
    const t = Zt(e, "kedge");
    if (le(e) || e.snatchBlock || e.quarterWork || e.sternLeft || !t || "run" !== e.phase || !e.map.expedition)
      return null;
    const n = he(e);
    return !n || n.d > t || n.d < 17
      ? null
      : {
          ...n,
          range: t,
          ready:
            e.b.speed <= 7 && !e.benchWork && !e.kedgeLine && !e.sternLeft && !e.grapnelLine && !e.quarterWork,
        };
  }
  function fe(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    if (e.sweepRun || e.soundingRun) return null;
    const t = Zt(e, "cooper");
    if (
      le(e) ||
      e.snatchBlock ||
      e.quarterWork ||
      e.sternLeft ||
      !t ||
      "run" !== e.phase ||
      !e.map.expedition ||
      e.cargo.length < 2 ||
      e.hipSide
    )
      return null;
    const n = he(e);
    if (!n || n.d > 75) return null;
    const r = e.cargo
      .filter((e) => "crate" === e.kind && !e.timber && !e.marked && !e.cradled)
      .sort((e, t) => e.v - t.v || e.id - t.id);
    if (!r.length) return null;
    const a = r[0],
      o = [],
      i = e.cargo.filter((e) => e !== a);
    let s = t;
    for (const t of [...i].sort((e, t) => t.v - e.v || e.id - t.id)) {
      const n = Math.min(t.frameCeiling ?? 1 / 0, e.map.salvage[t.id]?.[2] || t.v),
        r = Math.min(s, Math.max(0, n - t.v));
      r && (o.push({ id: t.id, amt: r }), (s -= r));
    }
    if (!o.length) return null;
    const l = i.map((e) => ({ ...e, v: e.v + (o.find((t) => t.id === e.id)?.amt || 0) }));
    return {
      cap: t,
      donor: a.id,
      donorValue: a.v,
      restored: t - s,
      repairs: o,
      net: on({ ...e, cargo: l }).total - on(e).total,
      ready:
        e.b.speed <= 7 &&
        !e.benchWork &&
        !e.kedgeLine &&
        !e.sternLeft &&
        !e.grapnelLine &&
        !e.quarterWork &&
        e.cargo.every((e) => (e.snag || 0) < 0.02),
    };
  }
  function ge(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    if (e.sweepRun || e.soundingRun) return null;
    const t = Zt(e, "sternway");
    return !t ||
      le(e) ||
      e.snatchBlock ||
      "run" !== e.phase ||
      !e.map.expedition ||
      e.t < 0.05 ||
      e.quarterWork ||
      e.sternLeft ||
      e.b.speed > 7 ||
      e.kedgeLine ||
      e.benchWork ||
      e.grapnelLine
      ? null
      : { range: t };
  }
  function me(e, t, n) {
    const r = 11 + 0.83 * t.r + 2,
      a = -2 - r * Math.sin(n * Math.PI),
      o = e.hipSide * r * Math.cos(n * Math.PI),
      i = e.b.a;
    return { x: e.b.x + a * Math.cos(i) - o * Math.sin(i), y: e.b.y + a * Math.sin(i) + o * Math.cos(i) };
  }
  function ke(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    if (e.sweepRun || e.soundingRun) return null;
    const t = Zt(e, "quarter");
    if (
      le(e) ||
      !t ||
      "run" !== e.phase ||
      !e.map.expedition ||
      !e.hipSide ||
      1 !== e.cargo.length ||
      e.b.speed > 7 ||
      e.sternLeft ||
      e.kedgeLine ||
      e.benchWork ||
      e.grapnelLine ||
      e.quarterWork ||
      e.map.docks.some((t) => c(e.b, t) < t.r + 12)
    )
      return null;
    const n = e.cargo[0];
    let r = n;
    for (let a = 1; a <= 24; a++) {
      const o = me(e, n, a / 24);
      if (!Qt(e.map, r, o, 0.8 * n.r + 0.45)) return { seconds: t, ready: !1 };
      r = o;
    }
    return { seconds: t, side: -e.hipSide, ready: !0 };
  }
  function be(e) {
    return { x: e.b.x - 15 * Math.cos(e.b.a), y: e.b.y - 15 * Math.sin(e.b.a) };
  }
  function ye(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    if (e.sweepRun || e.soundingRun) return null;
    if (!Zt(e, "block") || "run" !== e.phase || !e.map.expedition) return null;
    if (e.snatchBlock) return { on: !0 };
    if (
      e.blockHaul ||
      le(e) ||
      e.longLead ||
      e.cargo.some((e) => e.cradled) ||
      e.b.speed > 7 ||
      e.hipSide ||
      !e.cargo.length ||
      e.quarterWork ||
      e.sternLeft ||
      e.kedgeLine ||
      e.grapnelLine ||
      e.benchWork
    )
      return null;
    const t = e.cargo[0],
      n = he(e),
      r = be(e);
    return !n ||
      n.d > Zt(e, "block") ||
      t.warned ||
      t.snag > 0.02 ||
      c(t, n) < 17 ||
      c(r, t) < 12 ||
      !Qt(e.map, r, n, 2) ||
      !Qt(e.map, n, t, 0.77 * t.r + 0.3)
      ? null
      : { x: n.x, y: n.y, id: t.id, length: c(r, n) + c(n, t), on: !1 };
  }
  function we(e, t) {
    if (!e.snatchBlock) return;
    const n = e.cargo[0],
      r = n && n.id === e.snatchBlock.id ? c(be(e), n) : 0;
    delete e.snatchBlock,
      n && r > Gt(e, 0, n) + 0.5 && (e.blockHaul = { id: n.id, length: r }),
      tn(e, "blockOff", { why: t, hauling: !!e.blockHaul });
  }
  function xe(e) {
    const n = Zt(e, "backwind"),
      r = e.map.sling,
      a = e.spring;
    return e.guyFast ||
      !n ||
      !r ||
      "run" !== e.phase ||
      !a ||
      a.backwind ||
      a.pawl ||
      (e.map.round || t) - e.t <= n + 1e-6 ||
      c(e.b, r.post) > 108
      ? null
      : { seconds: n };
  }
  const Me = (e) =>
    !e.crossbeam &&
    !Ue(e) &&
    !e.sweepRun &&
    !e.soundingRun &&
    "run" === e.phase &&
    e.map.expedition &&
    !e.blockHaul &&
    !e.snatchBlock &&
    !e.hipSide &&
    !e.sternLeft &&
    !e.quarterWork &&
    !e.grapnelLine &&
    !e.benchWork &&
    !e.kedgeLine &&
    !le(e);
  function ve(e) {
    const t = Zt(e, "cradle"),
      n = e.cargo[0];
    if (
      e.packetWatch?.aboard ||
      !t ||
      !Me(e) ||
      1 !== e.cargo.length ||
      n.cradled ||
      n.marked ||
      n.timber ||
      !["crate", "sack"].includes(n.kind)
    )
      return null;
    const r = he(e);
    if (!r || r.d > 63 || e.map.docks.some((t) => c(e.b, t) <= t.r + 12)) return null;
    const a = c(n, e.b) <= 67 && !n.warned && (n.snag || 0) < 0.02 && Qt(e.map, n, e.b, 0.8 * n.r),
      o = e.t + t >= e.map.round - 1e-6;
    return {
      seconds: t,
      id: n.id,
      kind: n.kind,
      value: n.v,
      ready: a && !o && e.b.speed <= 7,
      detail: o
        ? "Too late to hoist before the tide turns."
        : a
          ? e.b.speed > 7
            ? "Stop beside the buoy."
            : "The deck carries its full weight."
          : "Bring the whole piece clear and close to the tug.",
    };
  }
  function Se(e) {
    const t = Zt(e, "drumline"),
      n = e.cargo.find((e) => !e.cradled);
    if (!t || !Me(e) || !n || e.map.docks.some((t) => c(e.b, t) <= t.r + 12)) return null;
    const r = e.cargo.every((e) => e.cradled || (!e.warned && (e.snag || 0) < 0.02)),
      a = e.t + 1.2 >= e.map.round - 1e-6;
    return {
      reach: t,
      seconds: 1.2,
      long: !!e.longLead,
      ready: r && !a && e.b.speed <= 7,
      detail: a
        ? "Too late to rig before the tide turns."
        : r
          ? e.b.speed > 7
            ? "Stop before working the drum."
            : e.longLead
              ? "Wind in before tighter water."
              : "Keep more room behind you."
          : "Clear the snag first.",
    };
  }
  const Re = (e) =>
    e.drogue ||
    e.quantRig ||
    e.rollerShoe ||
    e.skimNet ||
    e.liftBag ||
    e.pushFork ||
    e.lugUp ||
    e.stropOn ||
    void 0 !== e.stropArmed ||
    e.ferryRun ||
    e.crossbeam ||
    e.ferryWash ||
    le(e) ||
    e.snatchBlock ||
    e.blockHaul ||
    e.kedgeLine ||
    e.quarterWork ||
    e.sternLeft ||
    e.grapnelLine ||
    e.benchWork ||
    e.hipSide ||
    e.scullSet ||
    e.sluiceCrank;
  function Be(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    const t = Zt(e, "sweepoar");
    return t && "run" === e.phase && e.map.expedition
      ? e.sweepRun
        ? { active: !0, angle: t }
        : e.soundingRun ||
            Re(e) ||
            e.cargo.length < 2 ||
            e.cargo.at(-1).cradled ||
            e.b.speed < 22 ||
            e.map.docks.some((t) => c(t, e.b) < t.r + 8) ||
            e.t + 1 >= e.map.round ||
            e.cargo.some((e) => e.warned || (e.snag || 0) > 0.02)
          ? null
          : { angle: t, active: !1 }
      : null;
  }
  function We(e, t) {
    e.sweepRun && (delete e.sweepRun, tn(e, "sweepOff", { why: t }));
  }
  function Oe(e, t, n, r) {
    const a = e.sweepRun;
    if (!a || a.id !== t.id || e.cargo.at(-1) !== t || e.b.speed < 4 || r <= 0) return;
    const o = t.x - n.x,
      i = t.y - n.y,
      s = Math.hypot(o, i);
    if (s < 12) return;
    const l = Math.atan2(i, o),
      c = a.a + Math.PI - (a.blade * Zt(e, "sweepoar") * Math.PI) / 180,
      u = l + d(h(c, l), 1.9 * -r, 1.9 * r);
    (t.x = n.x + s * Math.cos(u)), (t.y = n.y + s * Math.sin(u));
  }
  const Le = Object.freeze({
      bellmouth: [
        [360, 533],
        [463, 489],
        [562, 519],
        [610, 465],
      ],
      cable: [
        [340, 650],
        [414, 691],
        [493, 639],
        [544, 674],
      ],
      boom: [
        [349, 633],
        [415, 591],
        [468, 615],
        [515, 562],
      ],
      lantern: [
        [499, 972],
        [548, 937],
        [607, 961],
        [650, 908],
      ],
      brine: [
        [480, 449],
        [559, 410],
        [616, 452],
        [674, 404],
      ],
      needle: [
        [555, 595],
        [579, 535],
        [568, 475],
        [630, 437],
      ],
    }),
    Te = (e) => [0, 26, 54, 86][e] || 0,
    Pe = (e, t) => Math.hypot(e.x - t[0], e.y - t[1]);
  function Ae(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    const t = Zt(e, "soundlead"),
      n = Le[e.map.id];
    if (!t || !n || "run" !== e.phase || e.soundingFiled) return null;
    const r = e.soundingRun,
      a = e.soundingReceipt;
    if (a) return { mode: "receipt", fee: a.fee, id: a.id };
    if (r) return { mode: "work", rank: t, n: r.n, fee: Te(r.n), id: r.id, marks: n, hold: r.hold };
    if (!e.cargo.length || e.sweepRun || Re(e) || Pe(e.b, n[0]) > 32) return null;
    const o = e.cargo.find((e) => !e.cradled);
    if (!o) return null;
    const i = e.map.round - e.t < 2.3;
    return {
      mode: "offer",
      marks: n,
      rank: t,
      ready: !i && e.b.speed <= 7 && !e.cargo.some((e) => e.warned),
      late: i,
      id: o.id,
    };
  }
  function Ce(e) {
    const t = e.soundingRun;
    return (
      !(!t || !t.n) &&
      ((e.soundingReceipt = { id: t.id, fee: Te(t.n) }),
      delete e.soundingRun,
      tn(e, "leadSealed", { fee: e.soundingReceipt.fee }),
      !0)
    );
  }
  function He(e, t) {
    return (
      !(!e.soundingRun && !e.soundingReceipt) &&
      (delete e.soundingRun, delete e.soundingReceipt, tn(e, "leadSpoiled", { why: t }), !0)
    );
  }
  const Ne = Object.freeze({
    bellmouth: [331, 467, 592, 469, 1],
    cable: [330, 609, 608, 496, 3],
    boom: [327, 699, 519, 511, 5],
    brine: [427, 467, 902, 312, 0],
    lantern: [457, 982, 667, 760, 6],
    needle: [534, 509, 799, 411, 1],
  });
  function Ie(e) {
    const t = Zt(e, "ferrybridle"),
      n = Ne[e.map.id];
    if (!t || !n || "run" !== e.phase) return null;
    const [r, a, o, i, s] = n,
      l = o - r,
      d = i - a,
      c = Math.hypot(l, d),
      u = l / c,
      h = d / c,
      p = e.map.pan
        ? Math.sin((2 * Math.PI * (e.t + 2)) / e.map.pan.period)
        : Math.sin(((e.t + s) * Math.PI) / 14),
      f = p < 0 ? -1 : 1,
      g = -h * f,
      m = u * f,
      k = ["E", "SE", "S", "SW", "W", "NW", "N", "NE"][(Math.round((4 * Math.atan2(m, g)) / Math.PI) + 8) % 8];
    return {
      x: r,
      y: a,
      ex: o,
      ey: i,
      ux: u,
      uy: h,
      len: c,
      cx: g,
      cy: m,
      flow: Math.abs(p),
      compass: k,
      max: t,
    };
  }
  function qe(e) {
    const t = Ie(e);
    if (!t) return null;
    if (e.ferryRun)
      return {
        mode: "on",
        ...t,
        along: e.ferryRun.u,
        detail:
          t.flow < 0.16
            ? "Slack water. Wait for the pennant to fill, or slip the wire."
            : "Current sets " +
              t.compass +
              ". Aim diagonally upstream, toward either landing. Brake holds the ring. Turning back into your tow can dent it.",
      };
    if (
      e.ferryWash ||
      e.turnRun ||
      e.packetOrder ||
      Re(e) ||
      e.sweepRun ||
      e.soundingRun ||
      e.cargo.some((e) => e.warned || (e.snag || 0) > 0.02)
    )
      return null;
    const n = { x: t.x, y: t.y },
      r = { x: t.ex, y: t.ey },
      a = c(e.b, n) < c(e.b, r) ? n : r,
      o = c(e.b, a);
    if (o > 99) return null;
    const i = o <= 34,
      s = Qt(e.map, e.b, a, 3) && Qt(e.map, e.b, e.b, 11.2);
    return {
      mode: "offer",
      ...t,
      near: i,
      far: a === r,
      ready: i && s && e.b.speed <= 7,
      detail: i
        ? s
          ? e.b.speed > 7
            ? "Stop beside the striped ferry post."
            : "Clip on, then point the bow diagonally upstream toward the other landing. You can slip at any point."
          : "Bring the ring clear of the bank."
        : "Stop within one boat length of a striped ferry post.",
    };
  }
  function Fe(e, t) {
    const n = e.ferryRun;
    if (!n) return !1;
    if ("hand" === t && Math.abs(n.speed) > 8) {
      const t = Ie(e);
      e.ferryWash = { speed: n.speed, x: t.ux, y: t.uy };
    }
    return delete e.ferryRun, (e.b.speed = 0), tn(e, "ferryLoose", { why: t }), !0;
  }
  function Ee(e) {
    const t = Zt(e, "checkguy"),
      n = e.map.sling;
    if (!t || !n || "run" !== e.phase) return null;
    const r = e.flights?.find((e) => e.check);
    if (r)
      return {
        mode: "flight",
        ready: !0,
        reach: t,
        detail: "Slip the guy now to send the freight free on its present course.",
      };
    if (e.guyFast)
      return {
        mode: "fast",
        ready: !0,
        reach: t,
        detail: "Helm held. Cast from this angle, or take the guy off to move the tug.",
      };
    if (!e.spring || e.spring.pawl || e.spring.collared || c(e.b, n.post) > 153) return null;
    const a = c(e.b, n.post),
      o = a >= 42 && a <= 115,
      i = Qt(e.map, e.b, e.b, 11.2) && Qt(e.map, e.b, e.spring.c, 2.4);
    return {
      mode: "offer",
      reach: t,
      ready: o && i && e.b.speed <= 7,
      detail: o
        ? i
          ? e.b.speed > 7
            ? "Stop on the side you want to check the freight toward."
            : "Belay to the tug. The line bends a taut cast toward you and costs reach. Press Cast again to slip it."
          : "Put the tug where you have an open lead to the striped freight."
        : "Park one to four boat lengths to the side of the post.",
    };
  }
  function je(e, t) {
    const n = e.flights?.find((e) => e.check);
    return !(!e.guyFast && !n) && (n && delete n.check, delete e.guyFast, tn(e, "guyOff", { why: t }), !0);
  }
  function De(e, t, n) {
    const r = t.check;
    if (!r) return null;
    const a = r.x - n.x,
      o = r.y - n.y,
      i = Math.hypot(a, o);
    if (i > r.reach || !Qt(e.map, n, r, 1.6) || x(n, r, e.map.sling.post.x, e.map.sling.post.y, 6) < 1)
      return je(e, "parted"), null;
    if (i <= r.rest || i < 1e-7) return null;
    const s = -(a * t.vx + o * t.vy) / i,
      l = d(4.2 * (i - r.rest) + 0.32 * Math.max(0, s), 0, 230);
    return { x: (a / i) * l, y: (o / i) * l };
  }
  const Ue = (e) =>
    e.drogue ||
    e.drogueRig ||
    e.quantRig ||
    e.rollerShoe ||
    e.skimNet ||
    e.liftWork ||
    e.liftBag ||
    e.pushFork ||
    e.lugUp ||
    e.stropOn ||
    void 0 !== e.stropArmed ||
    e.turnRun ||
    e.packetOrder ||
    e.ferryRun ||
    e.ferryWash ||
    e.scullSet ||
    e.sluiceCrank;
  function ze(e) {
    const t = Zt(e, "buoyturn");
    if (!t || !e.map.expedition || "run" !== e.phase) return null;
    if (e.turnRun)
      return {
        mode: "turn",
        deg: Math.max(0, Math.ceil((180 * e.turnRun.left) / Math.PI)),
        x: e.turnRun.x,
        y: e.turnRun.y,
      };
    if (
      e.packetOrder ||
      e.sweepRun ||
      e.soundingRun ||
      Re(e) ||
      e.cargo.some((e) => e.warned || (e.snag || 0) > 0.02)
    )
      return null;
    const n = he(e);
    if (!n || n.d > 100 || e.map.docks.some((t) => c(e.b, t) < t.r + 15)) return null;
    if (e.turnCleat && e.turnCleat.x === n.x && e.turnCleat.y === n.y) return null;
    const r = n.d || 1,
      a = (e.b.x - n.x) / r,
      o = (e.b.y - n.y) / r,
      i = Math.cos(e.b.a),
      s = Math.sin(e.b.a),
      l = a * i + o * s,
      d = a * s - o * i > 0 ? 1 : -1,
      u = Qt(e.map, e.b, n, 2.5) && Qt(e.map, e.b, e.b, 11.2),
      h = r >= 27 && r <= 62 && Math.abs(l) < 0.43 && e.b.speed >= 22 && u;
    return {
      mode: "near",
      ready: h,
      x: n.x,
      y: n.y,
      r: r,
      side: d,
      degrees: t,
      detail: u
        ? r < 27
          ? "Leave a boat length between the tug and buoy."
          : r > 62
            ? "Pass the buoy one or two boat lengths off your beam."
            : e.b.speed < 22
              ? "Get under way with the buoy beside you."
              : h
                ? "Catch the buoy on your " +
                  (d > 0 ? "starboard" : "port") +
                  " side. Brake or slip to leave on the tangent."
                : "Pass across the buoy, not straight at it."
        : "The spring cannot pass through the bank.",
    };
  }
  function Ge(e, t) {
    return (
      !!e.turnRun &&
      ((e.turnCleat = { x: e.turnRun.x, y: e.turnRun.y }),
      delete e.turnRun,
      tn(e, "turnSlipped", { why: t }),
      !0)
    );
  }
  const Ke = Object.freeze({
      bellmouth: [333, 567, 562, 24],
      cable: [320, 624, 656, 25],
      boom: [355, 697, 596, 26],
      brine: [341, 636, 503, 25],
      needle: [266, 563, 577, 25],
      lantern: [377, 688, 906, 25],
    }),
    $e = 68;
  function Ye(e, t = !1) {
    const n = e.packetWatch,
      r = Ke[e.map.id];
    if (!n || !r || (!t && (n.done || n.aboard)) || "run" !== e.phase) return null;
    const [a, o, i, s] = r,
      l = o - a,
      d = Math.PI * s,
      c = 2 * l + 2 * d,
      u = (((63 * (e.t - n.at)) % c) + c) % c;
    let p,
      f,
      g,
      m = u,
      k = !1;
    if (m < l) (p = a + m), (g = i - s), (f = 0);
    else if ((m -= l) < d) {
      const e = m / s - Math.PI / 2;
      (p = o + s * Math.cos(e)), (g = i + s * Math.sin(e)), (f = e + Math.PI / 2), (k = !0);
    } else if ((m -= d) < l) (p = o - m), (g = i + s), (f = Math.PI);
    else {
      m -= l;
      const e = Math.PI / 2 + m / s;
      (p = a + s * Math.cos(e)), (g = i + s * Math.sin(e)), (f = e + Math.PI / 2), (k = !0);
    }
    return {
      x: p,
      y: g,
      a: h(f, 0),
      bend: k,
      rate: 63,
      off: !(!n.aboard && !n.done),
      nextStraight: (u < l + d ? l + d - u : c - u) / 63,
      lx: p - 30 * Math.sin(f),
      ly: g + 30 * Math.cos(f),
    };
  }
  function Qe(e, t) {
    const n = e.b.x - t.x,
      r = e.b.y - t.y,
      a = n * Math.cos(t.a) + r * Math.sin(t.a),
      o = -n * Math.sin(t.a) + r * Math.cos(t.a);
    return t.bend
      ? "Wait for the straight reach."
      : o < 19 || o > 43 || Math.abs(a) > 26
        ? "Come alongside the striped right side."
        : Math.abs(h(e.b.a, t.a)) > Math.PI / 10
          ? "Match the launch’s heading."
          : Math.abs(e.b.speed - t.rate) > 11
            ? "Match the launch’s speed."
            : "";
  }
  function Je(e) {
    const t = Zt(e, "pilotladder"),
      n = e.packetWatch;
    if (!t || !Ke[e.map.id] || "run" !== e.phase || n?.done) return null;
    if (n?.aboard) return { mode: "aboard", fee: $e };
    if (!n) {
      return !(c(e.b, e.map.docks[0]) < e.map.docks[0].r && e.b.speed <= 7) ||
        e.cargo.length ||
        e.trips ||
        Re(e) ||
        e.turnRun ||
        e.sweepRun ||
        e.soundingRun
        ? null
        : { mode: "call", fee: $e };
    }
    const r = Ye(e),
      a = c(e.b, r);
    if (e.packetOrder) return { mode: "meet", p: r, sec: t, hold: e.packetOrder.hold, detail: Qe(e, r) };
    if (a > 150 || e.turnRun || e.sweepRun || e.soundingRun || Re(e)) return null;
    if (n.standDownUntil > e.t)
      return {
        mode: "near",
        p: r,
        sec: t,
        ready: !1,
        detail: "Too close last pass. The launch will reopen the ladder on its next straight.",
      };
    const o = e.cargo.some((e) => !e.cradled),
      i = !e.cargo.some((e) => e.cradled),
      s = e.b.speed > 10,
      l = n.ringUntil > e.t;
    return {
      mode: "near",
      p: r,
      sec: t,
      ready: o && i && (s || l),
      detail: o
        ? i
          ? s || l
            ? "Ring the telegraph: steer to close, release to match speed, Brake to fall back. Hold the striped side on a straight."
            : "Get under way before ringing half-ahead."
          : "The pilot needs the clear deck."
        : "Hook a paying tow first.",
    };
  }
  function _e(e, t) {
    return !!e.packetOrder && (delete e.packetOrder, tn(e, "packetAway", { why: t }), !0);
  }
  function Xe(e) {
    const t = Zt(e, "keeper"),
      n = e.map.docks[0];
    return !t || !Me(e) || e.cargo.length || c(e.b, n) >= n.r
      ? null
      : { seconds: t, closed: !!e.handHooks, ready: e.b.speed <= 7 };
  }
  function Ve(e) {
    if (!e.handHooks || "run" !== e.phase || e.cargo.length >= nn(e)) return null;
    let t = null,
      n = 1 / 0;
    for (const r of e.floats) {
      const a = c(e.b, r);
      a >= n || !Ze(e, r, a) || ((t = r), (n = a));
    }
    return t;
  }
  function Ze(e, t, n = c(e.b, t)) {
    return (
      t.cool <= 0 &&
      !t.cutAway &&
      (!t.staged || t.clearedBuoy) &&
      !e.passKinds?.includes(t.kind) &&
      It(e, t) &&
      n <= t.r + 19 + Zt(e, "hook") &&
      Qt(e.map, e.b, t, 0.65 * t.r)
    );
  }
  function et(e) {
    const t = Zt(e, "tongs");
    if (!t || !Me(e) || !e.cargo.length) return null;
    const n = he(e);
    if (!n || n.d > 68 || e.map.docks.some((t) => c(e.b, t) <= t.r + 12)) return null;
    const r = e.cargo.find((e) => "bell" === e.kind && !e.frameCeiling && !e.marked && !e.timber);
    if (!r) return null;
    const a = e.map.salvage[r.id][2],
      o = Math.ceil(0.2 * a),
      i = [
        r,
        ...e.cargo
          .slice(0, e.cargo.indexOf(r))
          .filter((e) => !e.cradled)
          .reverse(),
        be(e),
      ],
      s =
        c(e.b, r) <= 96 &&
        !r.warned &&
        (r.snag || 0) < 0.02 &&
        i.slice(0, -1).every((t, n) => Qt(e.map, t, i[n + 1], 0.77 * r.r + 0.25)),
      l = e.t + 2 >= e.map.round - 1e-6;
    return {
      inset: t,
      target: r.id,
      fee: o,
      from: r.v,
      seconds: 2,
      ready: s && !l && r.v > o && e.b.speed <= 7,
      detail: l
        ? "Too little tide left to strip the bell."
        : r.v <= o
          ? "This bell is too dented to strip."
          : s
            ? e.b.speed > 7
              ? "Stop beside the buoy."
              : "Keep the bell and its weight; sell it for less."
            : "Bring the bell clear and close.",
    };
  }
  function tt(e, t, n) {
    const r = n * Math.PI * t,
      a = Math.cos(r),
      o = Math.sin(r),
      i = e.dx * a - e.dy * o,
      s = e.dx * o + e.dy * a;
    return [
      { x: e.x + i, y: e.y + s },
      { x: e.x - i, y: e.y - s },
    ];
  }
  function nt(e) {
    const t = Zt(e, "shunt");
    if (!t || !Me(e) || e.cargo.length < 2 || e.map.docks.some((t) => c(e.b, t) < t.r + 16)) return null;
    const n = he(e);
    if (!n || n.d > 64) return null;
    const r = e.cargo.slice(-2),
      [a, o] = r;
    if (r.some((e) => e.cradled || e.marked || e.timber)) return null;
    const i = e.map.round - e.t <= t + 1e-6,
      s = e.soundingReceipt?.id,
      l = e.warrant,
      d = l && l.stage < 2 && !l.failed && ue(e),
      u = r.some((e) => e.id === s || (d && !d.failed && d.ids.includes(e.id))),
      h = {
        x: 0.5 * (a.x + o.x),
        y: 0.5 * (a.y + o.y),
        dx: 0.5 * (a.x - o.x),
        dy: 0.5 * (a.y - o.y),
        ids: [a.id, o.id],
        seconds: t,
      },
      p = { seconds: t, ids: h.ids, head: a.kind, tail: o.kind, ready: !1 };
    if (i || e.b.speed > 7 || u || !r.every((t) => !t.warned && (t.snag || 0) < 0.02 && c(e.b, t) < 142))
      return {
        ...p,
        detail: i
          ? "Too little tide to change the tow."
          : u
            ? "The pledged freight stays in its place."
            : e.b.speed > 7
              ? "Stop beside the buoy."
              : "Pull both pieces clear and settle the tow.",
      };
    const g = [
        { x: e.b.x, y: e.b.y, r: f },
        ...e.cargo
          .slice(0, -2)
          .filter((e) => !e.cradled)
          .map((e) => ({ x: e.x, y: e.y, r: 0.77 * e.r })),
      ],
      m = r.map((e) => 0.77 * e.r + 0.5);
    if (c(a, o) <= m[0] + m[1] + 0.5)
      return { ...p, detail: "Pull the ropes straight before exchanging the two pieces." };
    for (const t of [1, -1]) {
      let n = r,
        a = !0;
      for (let r = 1; r <= 32 && a; r++) {
        const o = tt(h, r / 32, t);
        (a = o.every(
          (t, r) => Qt(e.map, n[r], t, m[r]) && g.every((e) => x(n[r], t, e.x, e.y, e.r + m[r]) > 1),
        )),
          (n = o);
      }
      if (a)
        return {
          ...p,
          plan: { ...h, sign: t },
          ready: !0,
          detail: "Swap the last two. The helm is held while they cross.",
        };
    }
    return { ...p, detail: "Need open water on both sides of the tail." };
  }
  const rt = (e) => e.v + Math.ceil(0.6 * e.v);
  function at(e) {
    const t = e.map.sling;
    if (
      !Zt(e, "collar") ||
      !t ||
      !e.tickets?.some((e) => e.id === t.markedId && !e.collared) ||
      e.collarSpent ||
      "run" !== e.phase
    )
      return null;
    const n = "mill" === t.id ? 2 : 3;
    return e.floats.find((e) => e.id === n) || e.cargo.find((e) => e.id === n) || null;
  }
  function ot(e) {
    const n = e.map.sling,
      r = at(e),
      a = Zt(e, "collar");
    if (
      !r ||
      Ue(e) ||
      le(e) ||
      e.spring ||
      e.flights.length ||
      1 !== e.cargo.length ||
      e.cargo[0] !== r ||
      c(e.b, n.post) > 92
    )
      return null;
    const o = c(r, n.post);
    if (
      o < n.orbit - 12 ||
      o > n.capture + 5 ||
      c(e.b, r) <= f + r.r + 3 ||
      e.b.speed > 7 ||
      e.t + a + 1 >= (e.map.round || t) ||
      r.snag > 0.02 ||
      r.warned
    )
      return {
        ready: !1,
        kind: r.kind,
        seconds: a,
        detail:
          e.t + a + 1 >= (e.map.round || t)
            ? "Too little tide left for the heavy cast."
            : e.b.speed > 7
              ? "Stop with the freight by the post."
              : "Put the freight itself in the clear ring by the post.",
      };
    const i = u(r.x - n.post.x, r.y - n.post.y),
      s = { x: n.post.x + n.orbit * Math.cos(i), y: n.post.y + n.orbit * Math.sin(i) },
      l = 0.77 * r.r + 0.37,
      d =
        Qt(e.map, r, s, l) &&
        x(r, s, e.b.x, e.b.y, f + l) > 1 &&
        !e.map.rocks.some(([e, t, r]) => Math.abs(c(n.post, { x: e, y: t }) - n.orbit) <= l + r);
    return {
      ready: d,
      kind: r.kind,
      seconds: a,
      value: rt(r),
      aim: s,
      detail: d
        ? "A shorter throw. Miss and the freight dents; the first ticket is safe."
        : "Move the freight clear of the bank.",
    };
  }
  const it = (e) =>
      !Ue(e) &&
      !e.sweepRun &&
      !e.soundingRun &&
      "run" === e.phase &&
      e.map.expedition &&
      !e.blockHaul &&
      !e.snatchBlock &&
      !e.hipSide &&
      !e.sternLeft &&
      !e.quarterWork &&
      !e.grapnelLine &&
      !e.benchWork &&
      !e.kedgeLine &&
      !le(e),
    st = (e, t, n = 20) => e.map.docks.every((e) => c(e, t) >= e.r + n);
  function lt(e, t) {
    const n = e.warrant,
      r = n && n.stage < 2 && !n.failed && ue(e);
    return t.some((t) => t.id === e.soundingReceipt?.id || (r && !r.failed && r.ids.includes(t.id)));
  }
  const dt = (e) => !e.warned && (e.snag || 0) < 0.02 && !e.cradled && !e.marked && !e.timber,
    ct = (e) => 0.77 * e.r + 0.35;
  function ut(e) {
    const t = ((n = e.a), { x: Math.cos(n), y: Math.sin(n) });
    var n;
    return [
      { x: e.x + t.x * e.half, y: e.y + t.y * e.half },
      { x: e.x - t.x * e.half, y: e.y - t.y * e.half },
    ];
  }
  function ht(e, t, n, r) {
    for (let a = 0; a < 2; a++) {
      const o = ct(t[a]);
      if (!Qt(e.map, n[a], r[a], o) || x(n[a], r[a], e.b.x, e.b.y, f + o) <= 1) return !1;
    }
    return c(r[0], r[1]) >= ct(t[0]) + ct(t[1]) + 0.7;
  }
  function pt(e) {
    const t = Zt(e, "crossbeam"),
      n = e.cargo,
      r = !!e.crossbeam;
    if (
      !t ||
      !it(e) ||
      2 !== n.length ||
      n.some((e) => !["crate", "sack"].includes(e.kind) || e.marked || e.cradled || e.timber) ||
      !st(e, e.b, 12)
    )
      return null;
    const a = he(e);
    if (!r && (!a || a.d > 62)) return null;
    if (e.longLead) return { stowing: r, ready: !1, detail: "Wind in the pay-out drum to fit the crossbeam." };
    const o = { stowing: r, seconds: t, ready: !1 };
    if (e.t + t >= e.map.round - 1e-6) return { ...o, detail: "Not enough tide to re-rig these lines." };
    if (e.b.speed > 7) return { ...o, detail: "Stop before working the crossbeam." };
    if (n.some((e) => !dt(e)) || lt(e, n))
      return { ...o, detail: "Both pieces must be clear, unpledged and floating." };
    if (n.some((t) => c(t, e.b) > 105))
      return { ...o, detail: "Bring both pieces close without crowding the tug." };
    const i = (function (e, t, n) {
      const [r, a] = t,
        o = { x: (r.x + a.x) / 2, y: (r.y + a.y) / 2 },
        i = u(r.x - a.x, r.y - a.y),
        s = ct(r) + ct(a) + 1.5,
        l = { ...o, a: i, half: c(r, a) / 2 };
      if (2 * l.half < s) return null;
      const d = Math.atan2(be(e).y - o.y, be(e).x - o.x),
        p = n ? Math.max(s / 2, Math.min(18, l.half)) : Math.max(17, l.half, s / 2),
        f = n ? [d] : [d + Math.PI / 2, d - Math.PI / 2].sort((e, t) => Math.abs(h(e, i)) - Math.abs(h(t, i)));
      for (const n of f) {
        const r = h(n, i),
          a = { ...o, a: n, half: p };
        let s = t,
          d = !0;
        for (let n = 1; n <= 24 && d; n++) {
          const a = n / 24,
            c = ut({ ...o, a: i + a * r, half: l.half + a * (p - l.half) });
          if (!ht(e, t, s, c) || !Qt(e.map, c[0], c[1], 2)) {
            d = !1;
            break;
          }
          s = c;
        }
        if (d && Qt(e.map, be(e), a, 2)) return { from: l, end: a, turn: r, ids: t.map((e) => e.id) };
      }
      return null;
    })(e, n, r);
    return {
      ...o,
      plan: i,
      ready: !!i,
      detail: i
        ? "Same freight, shorter but wider. No extra pickups while the beam is fitted."
        : "Need clear water on both sides of the tow.",
    };
  }
  function ft(e) {
    const t = Zt(e, "handoff");
    if (!t || !it(e) || e.crossbeam) return null;
    const n = e.mooredTow;
    if (n) {
      const t = [n.pieces[0], n.pieces.at(-1)]
          .map((t, n) => ({ c: t, i: n, d: c(t, e.b) }))
          .sort((e, t) => e.d - t.d),
        r = t[0];
      if (r.d > 110) return null;
      const a = { mode: "take", count: n.pieces.length, ready: !1, end: r.i, seconds: 2 };
      if (!n.cleared)
        return { ...a, detail: "Sail well clear of the whole line, then come back to either end." };
      if (e.cargo.length) return { ...a, detail: "Come back with an empty hook to take the whole line." };
      if (e.t + 2 >= e.map.round - 1e-6 && !Zt(e, "quickhandoff"))
        return { ...a, detail: "The tide is too short to rehook the line." };
      if (e.b.speed > 7) return { ...a, detail: "Stop with the chosen end behind the tug." };
      const o = be(e),
        i = ({ c: t, d: r }) =>
          r >= f + t.r + 4 &&
          r <= 52 &&
          (t.x - e.b.x) * Math.cos(e.b.a) + (t.y - e.b.y) * Math.sin(e.b.a) <= -0.72 * r &&
          Qt(e.map, o, t, 2) &&
          n.pieces.every((n) => n === t || c(n, e.b) > f + n.r + 4),
        s = t.find(i),
        l =
          s && ((s.c.x - e.b.x) * Math.cos(e.b.a) + (s.c.y - e.b.y) * Math.sin(e.b.a)) / s.d <= -0.96
            ? Zt(e, "quickhandoff")
            : 0,
        d = Math.round(100 * (2 - l)) / 100;
      return e.t + d >= e.map.round - 1e-6
        ? { ...a, detail: "The tide is too short to rehook the line." }
        : s
          ? {
              ...a,
              end: s.i,
              seconds: d,
              ready: !0,
              detail:
                (s.i
                  ? "Take the far end: the line runs in reverse."
                  : "Take the near end: keep the existing order.") +
                (l ? " Straight pickup · " + d + "s." : ""),
            }
          : { ...a, detail: "Put either end 30–52 units astern. Face away from the line." };
    }
    if (e.handoffUsed || e.cargo.length < 2 || e.cargo.length > t || e.longLead) return null;
    const r = he(e);
    if (!r || r.d > 55 || !st(e, e.b)) return null;
    const a = { mode: "park", count: e.cargo.length, ready: !1, seconds: 2 };
    if (e.t + 2 >= e.map.round - 1e-6) return { ...a, detail: "The tide is too short to moor this line." };
    if (e.b.speed > 7) return { ...a, detail: "Stop by the buoy before mooring the line." };
    if (lt(e, e.cargo)) return { ...a, detail: "The pledged freight must stay on your line." };
    const [o, ...i] = e.cargo,
      s =
        dt(o) &&
        c(o, r) <= 91 &&
        Qt(e.map, r, o, 2) &&
        e.cargo.every(
          (t) =>
            dt(t) &&
            c(t, e.b) < 177 &&
            st(e, t, 10) &&
            Yt(e.map, t, t.r) &&
            !fn(e.map, t, ct(t)) &&
            c(t, e.b) > f + t.r + 3,
        ) &&
        i.every(
          (t, n) =>
            c(t, e.cargo[n]) >= ct(t) + ct(e.cargo[n]) && c(t, e.cargo[n]) < 58 && Qt(e.map, e.cargo[n], t, 2),
        );
    return {
      ...a,
      buoy: { x: r.x, y: r.y },
      ready: s,
      detail: s
        ? "Leave this exact line here, unpaid. Sail clear and return to either end."
        : "Stretch the line straight in clear water beside the buoy.",
    };
  }
  const gt = (e) => 15 + 0.85 * e.r + 4,
    mt = (e, t) => ({ x: e.x + Math.cos(e.a) * gt(t), y: e.y + Math.sin(e.a) * gt(t) }),
    kt = (e) => 0.8 * e.r + 0.35;
  function bt(e) {
    const t = Zt(e, "pushfork"),
      n = !!e.pushFork,
      r = e.b;
    if (
      !t ||
      "run" !== e.phase ||
      !e.map.expedition ||
      e.cargo.length > 1 ||
      e.crossbeam ||
      (n ? le(e) : !it(e)) ||
      !st(e, r, 12)
    )
      return null;
    const a = (e) => ["drum", "bell", "motor"].includes(e.kind) && dt(e),
      o = (e) => {
        const t = c(r, e),
          n = e.x - r.x,
          a = e.y - r.y;
        return n * Math.cos(r.a) + a * Math.sin(r.a) >= 0.72 * t;
      },
      i = !e.cargo.length,
      s = i
        ? e.floats
            .filter(
              (t) =>
                a(t) &&
                t.cool <= 0 &&
                !t.cutAway &&
                !t.staged &&
                !t.eddy &&
                !e.passKinds?.includes(t.kind) &&
                c(r, t) <= 63 &&
                c(r, t) > f + kt(t) + 1 &&
                o(t) &&
                Qt(e.map, t, mt(r, t), kt(t)),
            )
            .reduce((e, t) => (!e || c(r, t) < c(r, e) ? t : e), null)
        : e.cargo[0];
    if (!s || !a(s)) return null;
    const l = { stowing: n, loose: i, seconds: n ? 0.65 : t, kind: s.kind, id: s.id, ready: !1 };
    if (e.t + l.seconds >= e.map.round - 1e-6) return { ...l, detail: "Not enough tide to work the bow fork." };
    if (e.b.speed > 7) return { ...l, detail: "Stop before working the bow fork." };
    if (n) return { ...l, ready: !0, detail: "Return this piece to the ordinary towline." };
    if (e.longLead || lt(e, [s]))
      return { ...l, detail: "Use the ordinary short tow, with unpledged freight." };
    const d = c(r, s),
      u = kt(s),
      h = mt(r, s);
    return d > 63 || d <= f + u + 1 || !o(s)
      ? { ...l, detail: "Stop with this freight a short distance in front of the bow." }
      : !Qt(e.map, s, h, u) || x(s, h, r.x, r.y, f + u) <= 1 || !Qt(e.map, r, h, 1.5)
        ? { ...l, detail: "The bow and freight both need clear water." }
        : {
            ...l,
            ready: !0,
            detail: "Push it ahead with no trailing swing. Take wide turns and watch the leading edge.",
            end: h,
          };
  }
  const yt = (e) => Math.min(e.v - 1, Math.ceil(0.15 * e.v));
  function wt(e, n = !1) {
    const r = Zt(e, "cutcleat");
    if (
      !r ||
      e.cutUsed ||
      e.crossbeam ||
      e.pushFork ||
      !it(e) ||
      e.cargo.length < 2 ||
      !st(e, e.b, 15) ||
      e.t + 0.1 >= (e.map.round || t)
    )
      return n && e.cutWindow && delete e.cutWindow, null;
    const a = Math.min(r, e.cargo.length - 1),
      o = [],
      i = n ? {} : null;
    for (let t = 1; t <= a; t++) {
      const r = e.cargo.length - t,
        a = e.cargo.slice(r),
        s = e.cargo[r - 1],
        l = e.b.speed >= 25 && c(s, a[0]) >= Gt(e, r, a[0]) + 4,
        d = a.some((e) => (e.snag || 0) > 0.06),
        u = s.id + ":" + a.map((e) => e.id).join(","),
        h = l || d ? e.t + 0.9 : e.cutWindow?.[u];
      h > e.t &&
        (a.some((t) => t.cradled || t.marked || !st(e, t, 10) || !Yt(e.map, t, t.r) || fn(e.map, t, kt(t))) ||
          lt(e, a) ||
          (n && (i[u] = h),
          o.push({
            n: t,
            kinds: a.map((e) => e.kind),
            total: a.reduce((e, t) => e + t.v, 0),
            damage: a.reduce((e, t) => e + yt(t), 0),
          })));
    }
    return (
      n && (o.length ? (e.cutWindow = i) : e.cutWindow && delete e.cutWindow),
      o.length
        ? { choices: o, detail: "Make a deliberate cut or keep the line. Released freight stays here unpaid." }
        : null
    );
  }
  const xt = (e, t) => Math.hypot((t.x - e.x) / e.rx, (t.y - e.y) / e.ry),
    Mt = (e) => "drum" === e.kind || "bell" === e.kind || "motor" === e.kind;
  function vt(e) {
    const t = Zt(e, "liftbag"),
      n = e.map.pan;
    if (!t || !n || "run" !== e.phase) return null;
    if (e.liftBag)
      return {
        active: !0,
        id: e.liftBag.id,
        left: e.liftBag.left,
        entered: e.liftBag.entered,
        ready: e.b.speed <= 7,
      };
    if (
      e.liftUsed ||
      !it(e) ||
      e.crossbeam ||
      e.cargo.length < n.minLoad ||
      e.cargo.length > n.minLoad - 1 + Zt(e, "pansling") ||
      e.t + 2.5 >= e.map.round
    )
      return null;
    const r = e.cargo.filter(Mt);
    if (
      1 !== r.length ||
      e.cargo.some((e) => !dt(e) || (!Mt(e) && "crate" !== e.kind && "sack" !== e.kind)) ||
      lt(e, [r[0]])
    )
      return null;
    const a = r[0],
      o = xt(n, e.b);
    if (o < 1.025 || o > 1.46 || kn(e).high || e.cargo.some((e) => xt(n, e) < 1.015)) return null;
    const i = Yt(e.map, a, a.r + 8) && !fn(e.map, a, 0.77 * a.r + 7);
    return {
      active: !1,
      id: a.id,
      air: t,
      kind: a.kind,
      ready: i && e.b.speed <= 7,
      detail: i ? "Stop just outside the drying oval." : "The wider bag needs clearance from rock and shore.",
    };
  }
  function St(e, t) {
    return !!e.liftBag && (delete e.liftBag, tn(e, "liftFinish", { why: t }), !0);
  }
  const Rt = (e, t) => ({
      x: e.x - 28 * Math.cos(e.a) - 40 * t * Math.sin(e.a),
      y: e.y - 28 * Math.sin(e.a) + 40 * t * Math.cos(e.a),
    }),
    Bt = (e) => ({ x: e.x - 13 * Math.cos(e.a), y: e.y - 13 * Math.sin(e.a) });
  function Wt(e) {
    const t = Zt(e, "skimnet"),
      n = e.b;
    if (!t || !e.map.expedition || "run" !== e.phase) return null;
    if (e.skimNet) return { active: !0, ...e.skimNet };
    if (
      e.skimSpent ||
      e.cargo.length ||
      e.handHooks ||
      e.t + 1.5 >= e.map.round ||
      !it(e) ||
      e.crossbeam ||
      !st(e, n, 17)
    )
      return null;
    const r = (r) => {
        const a = Rt(n, r);
        return st(e, a, 3) && Yt(e.map, a, t) && !fn(e.map, a, 0.86 * t) && Qt(e.map, Bt(n), a, 2);
      },
      a = r(-1),
      o = r(1);
    return a || o ? { active: !1, radius: t, port: a, starboard: o, ready: n.speed <= 7 } : null;
  }
  function Ot(e, t) {
    if (!e.skimNet) return !1;
    const n = e.skimNet.count;
    return delete e.skimNet, tn(e, "skimOff", { why: t, count: n }), !0;
  }
  const Lt = Object.freeze([
      Object.freeze({ id: 4, x: 528, y: 615, name: "Sawpit winch" }),
      Object.freeze({ id: 5, x: 1385, y: 475, name: "Upper Boom winch" }),
    ]),
    Tt = Object.freeze([
      Object.freeze({ x: 983, y: 542, name: "Bell Water ring" }),
      Object.freeze({ x: 763, y: 792, name: "Lower Reach ring" }),
    ]);
  function Pt(e, t, n) {
    return (
      n?.eddy &&
      n.cool <= 0 &&
      !e.passKinds?.includes(n.kind) &&
      !lt(e, [n]) &&
      c(t, n) >= 51 &&
      c(t, n) <= 148 &&
      Qt(e.map, t, n, 2)
    );
  }
  function At(e) {
    const t = Zt(e, "boombrake");
    if (!t || "boom" !== e.map.id || "run" !== e.phase) return null;
    if (e.boomBrakeRig) return { mode: "rig", ready: !0, left: e.boomBrakeRig.left };
    if (e.boomBrake) {
      return { mode: "working", ready: !1, left: e.boomBrake.left };
    }
    if (e.boomBrakeUsed || e.cargo.length || e.handHooks || !it(e)) return null;
    const n = Lt.findIndex((t) => c(t, e.b) <= 34);
    if (n < 0) return null;
    const r = Lt[n],
      a = e.floats.find((e) => e.id === r.id),
      o = e.t + 1 + 1.5 >= e.map.round,
      i = !o && Pt(e, r, a) && e.b.speed <= 7;
    return {
      mode: "offer",
      ready: i,
      idx: n,
      seconds: t,
      name: r.name,
      target: a?.eddy && a.v,
      detail: o
        ? "Not enough tide left to rig this winch."
        : a?.eddy
          ? e.passKinds?.includes(a.kind)
            ? "Open the crate hooks before setting off."
            : e.b.speed > 7
              ? "Stop inside the painted winch ring."
              : i
                ? "One second to throw. Then leave the wheel and catch the real timber."
                : "Wait for the timber to pass within the clear throw arc."
          : "This winch’s timber is gone.",
    };
  }
  function Ct(e, t) {
    e.boomBrake && (delete e.boomBrake, tn(e, "brakeBoomRelease", { why: t }));
  }
  function Ht(e, t) {
    const n = Tt[t],
      r = e.cargo.at(-1);
    if (e.cargo.length < 2 || !r || c(r, n) > 43 || c(e.b, n) > 158 || !e.cargo.every(dt) || lt(e, [r]))
      return null;
    const a = 0.77 * r.r + 1,
      o = [{ ...e.b, r: f }, ...e.cargo.slice(0, -1).map((e) => ({ ...e, r: 0.77 * e.r }))];
    return !Qt(e.map, r, n, a) ||
      o.some((e) => x(r, n, e.x, e.y, a + e.r + 1) <= 1) ||
      !Yt(e.map, Tt[1 - t], r.r + 3) ||
      fn(e.map, Tt[1 - t], r.r + 3) ||
      [...e.floats, ...(e.mooredTow?.pieces || [])].some((e) => c(e, Tt[1 - t]) < e.r + r.r + 2)
      ? null
      : r;
  }
  function Nt(e) {
    const t = Zt(e, "highline");
    if (!t || "lantern" !== e.map.id || "run" !== e.phase) return null;
    if (e.highlineRig) return { mode: "rig", ready: !0, left: e.highlineRig.left };
    if (e.highlineLift) {
      const t = e.highlineLift;
      return { mode: "carry", ready: !1, left: t.seconds - t.elapsed, kind: t.c.kind, to: Tt[1 - t.idx].name };
    }
    if (e.highlineArrival) {
      const t = e.floats.find((t) => t.id === e.highlineArrival.id);
      if (t)
        return {
          mode: "landed",
          ready: !1,
          kind: t.kind,
          to: Tt[e.highlineArrival.idx].name,
          tailFar: c(e.b, t) < 94 && !It(e, t),
        };
    }
    if (e.highlineUsed || !it(e) || e.crossbeam || !e.cargo.length) return null;
    const n = Tt.findIndex((t) => c(e.b, t) <= 158);
    if (n < 0) return null;
    const r = Tt[n],
      a = Ht(e, n),
      o = e.t + 1.4 + t + 1 >= e.map.round;
    return {
      mode: "offer",
      ready: !!a && !o && e.b.speed <= 7,
      idx: n,
      seconds: t,
      kind: a?.kind,
      v: a?.v,
      from: r.name,
      to: Tt[1 - n].name,
      detail: o
        ? "Not enough tide left to lift and collect."
        : e.cargo.length < 2
          ? "The derrick splits a tow: bring two or more pieces."
          : a
            ? e.b.speed > 7
              ? "Stop with the tail in the painted ring."
              : "The derrick lifts your last piece only. Bring your tug around the rocks to collect."
            : "Pull the tail just past the ring, then stop with the line clear.",
    };
  }
  function It(e, t) {
    if (e.highlineArrival?.id !== t.id && void 0 === t.brakeDelay) return !0;
    const n = pn(e),
      r = e.cargo.length ? Math.min(96, 65 + 5 * (e.cargo.length - 1)) : 57;
    return c(n, t) <= r && Qt(e.map, n, t, 0.7 * t.r);
  }
  function qt(e, t) {
    return (
      e.highlineArrival?.id === t.id &&
      (delete e.highlineArrival, tn(e, "highlineRecovered", { kind: t.kind }), !0)
    );
  }
  function Ft(e, t, n) {
    const r = e.boomBrake;
    if (r?.id === t.id) {
      const a = Lt[r.idx],
        o = Math.min(r.left, n);
      !Qt(e.map, a, t, 2) || c(a, t) > 154
        ? Ct(e, "line")
        : ((t.brakeDelay = (t.brakeDelay || 0) + o * (1 - 0.32)),
          (r.left -= o),
          r.left <= 1e-7 && Ct(e, "time"));
    }
    en(t, e.t - (t.brakeDelay || 0));
  }
  function Et(e, t) {
    const n = e.cargo.at(-1);
    return n &&
      e.cargo.length >= 2 &&
      (void 0 === t || t === n.id) &&
      e.cargo.every(dt) &&
      st(e, e.b, 20) &&
      st(e, n, 12) &&
      !lt(e, [n])
      ? n
      : null;
  }
  function jt(e) {
    const t = Zt(e, "stormdrogue");
    if (!t || "run" !== e.phase || "cable" !== e.map.id) return null;
    if (e.drogueRig) return { mode: "rig", ready: !0, left: e.drogueRig.left };
    if (e.drogue) {
      const t = e.drogue,
        n = e.cargo.at(-1),
        r = e.cargo.at(-2);
      return {
        mode: "set",
        ready: !0,
        left: t.left,
        taut: t.pull > 0.7,
        point: n && r ? Dt(n, r) : null,
        cargo: n,
      };
    }
    if (e.drogueUsed || !it(e) || e.crossbeam || e.longLead || e.handHooks) return null;
    const n = Et(e),
      r = e.cargo.at(-2);
    if (!n || !e.map.rocks.some(([e, t, r]) => Math.hypot(n.x - e, n.y - t) < r + 184)) return null;
    const a = Dt(n, r),
      o = e.t + 1.25 + 2 >= e.map.round,
      i = c(n, r) > 20 && Qt(e.map, n, a, 8) && c(a, e.b) > 22;
    return {
      mode: "offer",
      ready: !o && i && e.b.speed <= 7,
      seconds: t,
      kind: n.kind,
      detail: o
        ? "Too little tide to set the drogue."
        : e.b.speed > 7
          ? "Stop near the bend with the line clear."
          : i
            ? "The cone holds back your last " +
              n.kind +
              ". Ease around the bend and Brake to recover. A hard pull breaks it free."
            : "Need clear water behind the tail.",
    };
  }
  function Dt(e, t) {
    const n = e.x - t.x,
      r = e.y - t.y,
      a = Math.hypot(n, r) || 1;
    return { x: e.x + (27 * n) / a, y: e.y + (27 * r) / a, ux: n / a, uy: r / a };
  }
  function Ut(e, t) {
    return (
      !(!e.drogueRig && !e.drogue) &&
      (delete e.drogueRig, delete e.drogue, tn(e, "drogueEnd", { reason: t }), !0)
    );
  }
  function zt(e, t, n, r, a, o, i) {
    const s = e.drogue;
    if (s?.id !== t.id) return i;
    if (((s.pull = d((r - a) / 46, 0, 1)), s.pull >= 1)) return Ut(e, "part"), i;
    const l = Dt(t, n);
    if (!Qt(e.map, t, l, 8)) return Ut(e, "foul"), i;
    const c = r * i,
      u = 15 + 13 * s.pull;
    return c > 0 ? i * Math.min(1, (o * u) / c) : i;
  }
  function Gt(e, t, n) {
    const r = (0 === t ? 34 : 27 + 0.22 * n.r) * (1 - Zt(e, "hawser") / 100) + ((0 === t && e.longLead) || 0);
    if (0 === t || !e.gathered || e.cargo.length < 3) return r;
    const a = 0.77 * (e.cargo[t - 1]?.r + n.r) + 1.2;
    return Number.isFinite(a) ? Math.max(Math.min(a, r), r - e.gathered) : r;
  }
  function Kt(e, t, n, r, a) {
    const o = Zt(e, "chafe") / 100;
    if (!o || !e.map.expedition || a <= 0 || t.warned || !t.impactReady) return;
    const i = (t.x - n) / a,
      s = (t.y - r) / a;
    if (Math.hypot(i, s) < 8) return;
    const l = { x: t.x + i * o, y: t.y + s * o };
    for (const [n, r, a] of e.map.rocks) {
      const d = a + 0.77 * t.r,
        c = d + 10 * o,
        u = n - t.x,
        h = r - t.y,
        p = Math.hypot(u, h);
      if (p <= d + 0.6 || u * i + h * s <= 0) continue;
      const f = x(t, l, n, r, c);
      f <= 1 &&
        (!e.chafeNear || f * o < e.chafeNear.time) &&
        (e.chafeNear = { id: t.id, x: n - (u * a) / p, y: r - (h * a) / p, time: f * o });
    }
  }
  function $t(e, t, n) {
    const r = Math.cos(e.a),
      a = Math.sin(e.a),
      o = 11 + 0.83 * t.r + 2;
    return { x: e.x - 2 * r - n * a * o, y: e.y - 2 * a + n * r * o };
  }
  function Yt(e, t, n) {
    return t.x >= n + 4 && t.x <= e.w - n - 4 && t.y >= n + 4 && t.y <= e.h - n - 4;
  }
  function Qt(e, t, n, r) {
    return Yt(e, n, r) && !e.rocks.some(([e, a, o]) => x(t, n, e, a, o + r) <= 1);
  }
  function Jt(e, t) {
    const n = e.b,
      r = e.map,
      a = r.pan;
    if (!Qt(r, n, t, 0.8 * t.r) || r.docks.some((e) => x(n, t, e.x, e.y, e.r + 12) <= 1)) return !1;
    if (!a) return !0;
    const o = a.rx + t.r,
      i = a.ry + t.r,
      s = (e) => ({ x: (e.x - a.x) / o, y: (e.y - a.y) / i });
    return x(s(n), s(t), 0, 0, 1) > 1;
  }
  function _t(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    const t = Zt(e, "grapnel");
    if (
      e.handHooks ||
      le(e) ||
      !t ||
      "run" !== e.phase ||
      !e.map.expedition ||
      e.cargo.length ||
      e.hipSide ||
      e.kedgeLine ||
      e.benchWork ||
      e.sternLeft ||
      e.quarterWork ||
      e.b.speed > 7
    )
      return null;
    const n = e.b;
    let r = null,
      a = t + 1;
    for (const o of e.floats) {
      if (
        o.marked ||
        o.timber ||
        o.eddy ||
        o.staged ||
        o.cutAway ||
        o.cool > 0 ||
        e.passKinds?.includes(o.kind)
      )
        continue;
      const i = c(n, o);
      i > t ||
        i >= a ||
        i <= o.r + 19 + Zt(e, "hook") + 0.5 ||
        Math.abs(h(u(o.x - n.x, o.y - n.y), n.a)) > Math.PI / 9 ||
        !Jt(e, o) ||
        ((r = o), (a = i));
    }
    return r;
  }
  function Xt(e) {
    if (e.crossbeam) return null;
    if (Ue(e)) return null;
    if ("run" !== e.phase || !e.map.expedition || e.sternLeft || e.snatchBlock || e.sweepRun || e.soundingRun)
      return null;
    if (le(e))
      return {
        id: "freightWorking",
        label: e.handWork
          ? "Hooking…"
          : e.shuntWork
            ? "Changing tow…"
            : e.tongsWork
              ? "Stripping…"
              : e.cradleWork
                ? "Hoisting…"
                : "Rigging…",
        ready: !1,
        detail: "The helm is held while the deck crew works.",
      };
    if (e.handHooks && Me(e)) {
      const t = Ve(e),
        n = Zt(e, "keeper");
      if (t) {
        const r = e.t + n >= e.map.round - 1e-6;
        return {
          id: "handpick",
          target: t.id,
          seconds: n,
          label: "Hook " + t.kind + " $" + t.v,
          ready: e.b.speed <= 7 && !r,
          detail: r
            ? "Too little tide for a hand hook."
            : e.b.speed > 7
              ? "Stop to take this piece."
              : "Take only this piece. The hooks stay closed.",
        };
      }
      if (!e.cargo.length)
        return {
          id: "handIdle",
          label: "Hand hooks",
          ready: !1,
          detail: "Approach one piece, then stop to hook.",
        };
    }
    if (e.grapnelLine)
      return {
        id: "grapnelWorking",
        label: "Reeling",
        ready: !1,
        detail: "Stay still to reel. Steer or brake to let go.",
      };
    if (!e.cargo.length) {
      const t = _t(e);
      return t
        ? {
            id: "grapnel",
            label: "Grapnel",
            ready: !0,
            target: t.id,
            detail: "Reel the " + t.kind + " toward your hook. Steer or brake to let go.",
          }
        : null;
    }
    const t = e.b.speed <= 7;
    if (e.quarterWork)
      return {
        id: "working",
        label: "Shifting…",
        ready: !1,
        detail: "The line is being walked around the stern.",
      };
    if (e.hipSide)
      return {
        id: "unlash",
        label: "Unlash",
        ready: t,
        detail: t ? "Put this piece back on the towline." : "Stop to unlash your side load.",
      };
    if (e.map.docks.some((t) => c(e.b, t) < t.r + 12)) return null;
    const n = e.cargo.at(-1);
    if (n.cradled) return null;
    if (1 === e.cargo.length) {
      if (
        Zt(e, "hip") < ("motor" === n.kind ? 3 : ["drum", "bell"].includes(n.kind) ? 2 : 1) ||
        n.marked ||
        n.timber
      )
        return null;
      const r =
        t &&
        !n.warned &&
        (n.snag || 0) < 0.02 &&
        (function (e, t) {
          const n = t.x - e.b.x,
            r = t.y - e.b.y,
            a = -Math.sin(e.b.a) * n + Math.cos(e.b.a) * r < 0 ? -1 : 1;
          for (const n of [a, -a]) {
            const r = $t(e.b, t, n);
            if (Qt(e.map, t, r, 0.8 * t.r)) return n;
          }
          return 0;
        })(e, n);
      return {
        id: "lash",
        label: "Lash",
        ready: !!r,
        side: r || 0,
        detail: t
          ? r
            ? "Lash alongside. The load becomes part of your beam."
            : "Move the tug and freight clear of the bank."
          : "Stop to lash one load alongside.",
      };
    }
    const r = Zt(e, "laybuoy");
    if (!r) return null;
    const a = e.floats.filter((e) => e.staged).length,
      o = e.map.docks.some((e) => c(n, e) < e.r + 8),
      i =
        t && a < r && !o && !n.warned && (n.snag || 0) < 0.02 && Yt(e.map, n, n.r) && !fn(e.map, n, 0.8 * n.r);
    return {
      id: "stage",
      label: "Stage tail",
      ready: !!i,
      detail:
        a >= r
          ? "Recover a staged piece to free a buoy."
          : t
            ? o
              ? "Move the tail clear of the quay before staging."
              : i
                ? "Leave only the last piece here. It is unpaid until it returns to the quay."
                : "Pull the tail clear of the bank before staging."
            : "Stop outside the quay to stage the last piece.",
    };
  }
  function Vt(e) {
    const t = Zt(e, "almanac");
    return !t || "run" !== e.phase || !e.map.eddies || e.b.speed > 8
      ? []
      : e.floats
          .filter((t) => t.eddy && e.boomBrake?.id !== t.id && c(e.b, t) <= 430)
          .map((n) => {
            const r = [];
            for (let a = 0; a <= 3 * t; a++) {
              const t = { eddy: n.eddy };
              en(t, e.t + a / 3 - (n.brakeDelay || 0)), r.push({ x: t.x, y: t.y });
            }
            return { id: n.id, horizon: t, arc: r };
          });
  }
  const Zt = (e, t) => e.skillEffects?.[t] ?? 0;
  function en(e, t) {
    const r = e.eddy,
      a = r.phase + ((t * n) / r.period) * r.sign;
    (e.x = r.x + r.rx * Math.cos(a)),
      (e.y = r.y + r.ry * Math.sin(a)),
      (e.a = Math.atan2(r.sign * r.ry * Math.cos(a), -r.sign * r.rx * Math.sin(a)));
  }
  function tn(e, t, n = {}) {
    e.events.push({ type: t, ...n });
  }
  const nn = (e) => (e.hipSide ? 1 : (e.map.expedition ? 8 : 5) + Zt(e, "rack")),
    rn = ["crate", "sack", "drum", "bell", "motor"];
  function an(e) {
    const t = Zt(e, "manifest");
    if (!t || !e.map.expedition || e.manifestPaid || 3 !== e.hull) return null;
    const n = new Set(e.cargo.map((e) => e.kind)),
      r = rn.filter((e) => n.has(e)).length;
    return { count: r, bonus: r === rn.length ? t : 0 };
  }
  function on(e, t = !0) {
    const n = e.cargo.reduce((e, t) => e + t.v, ((e) => e.tickets?.reduce((e, t) => e + t.value, 0) || 0)(e)),
      r = e.cargo.length >= 3 ? 10 * (e.cargo.length - 2) : 0,
      a = e.cargo.filter((e) => "bell" === e.kind).length >= 2 ? 45 : 0,
      o = e.map.expedition && 3 === e.hull ? Zt(e, "bond") : 0,
      i = o ? Math.floor((e.cargo.reduce((e, t) => e + (t.v >= 100 ? t.v : 0), 0) * o) / 100) : 0,
      s = (t && an(e)?.bonus) || 0;
    return {
      amount: n,
      bonus: r,
      pairBonus: a,
      ...(i ? { surveyBonus: i } : {}),
      ...(s ? { manifestBonus: s } : {}),
      total: n + r + a + i + s,
    };
  }
  function targetDock(e) {
    const { b: t, map: n } = e;
    return (
      cn(e) ||
      n.docks.reduce(
        (r, a) => {
          const o =
            n.crossings.length && t.y >= n.divide != a.y >= n.divide
              ? Math.min(...n.crossings.map((n) => c(t, n) + c(n, a) + n.loadPenalty * e.cargo.length))
              : c(t, a);
          return o < r.cost ? { dock: a, cost: o } : r;
        },
        { dock: n.docks[0], cost: 1 / 0 },
      ).dock
    );
  }

  // One quote for the HUD, pause menu, exit confirmation and actual unload.
  function bankQuote(e, t = targetDock(e)) {
    const n = on(e),
      r =
        e.packetWatch?.aboard &&
        !e.packetWatch.done &&
        e.hull === e.packetWatch.hull &&
        t === e.map.docks[0] &&
        c(e.b, t) < t.r &&
        e.cargo.length
          ? $e
          : 0,
      a = "cutwater" === e.map.id && "ferry" === t?.id && e.cargo.some((e) => "drum" === e.kind) ? 50 : 0;
    let o = 0,
      i = 0;
    if (
      e.map.expedition &&
      t &&
      c(e.b, t) < t.r &&
      (e.cargo.length >= 3 && 3 === e.hull && e.b.speed <= 12 && (o = Zt(e, "berth")),
      !e.backhaulPaid && e.lastKinds?.length >= 2)
    ) {
      new Set(e.cargo.map((e) => e.kind).filter((t) => !e.lastKinds.includes(t))).size >= 2 &&
        (i = Zt(e, "backhaul"));
    }
    const s = (function (e, t) {
        if (!e.warrant || 1 !== e.warrant.stage || t !== e.map.docks[0]) return 0;
        const n = ue(e);
        return n && !n.failed && 1 === e.cargo.length && e.cargo[0].id === n.ids[1] ? n.fee : 0;
      })(e, t),
      l = e.soundingReceipt,
      d =
        l && !e.soundingFiled && e.map.expedition && t && c(e.b, t) < t.r && e.cargo.some((e) => e.id === l.id)
          ? l.fee
          : 0;
    return {
      ...n,
      fuelBonus: a,
      ...(r ? { pilotFare: r } : {}),
      ...(d ? { soundingBonus: d } : {}),
      ...(s ? { warrantBonus: s } : {}),
      ...(o ? { berthBonus: o } : {}),
      ...(i ? { backhaulBonus: i } : {}),
      total: n.total + a + o + i + s + d + r,
    };
  }
  const ln = (e) => e.map.docks.find((t) => c(e.b, t) < t.r) || null;
  function dn(e) {
    return e.scullSet
      ? "Hold Brake to stow the beam scull."
      : e.quantRig
        ? "Hold Brake to put away the quant poles."
        : "riding" === e.rollerShoe?.mode
          ? "Hold Brake to slip the roller shoe."
          : e.stropOn
            ? "Hold Brake to release the rock strop."
            : e.sluiceCrank
              ? "Finish winding the sluice wheel first."
              : e.beamWork || e.handoffWork || e.forkWork || e.liftWork
                ? "Wait for the current deck work to finish."
                : "";
  }
  function cn(e) {
    return "run" !== e.phase || (!e.cargo.length && !e.tickets?.length) || dn(e) ? null : ln(e);
  }
  function un(e) {
    return null !== cn(e);
  }
  function hn(e, t) {
    if ("run" !== e.phase) return !1;
    if ("bank" === t) {
      const t = cn(e);
      if (!t) return !1;
      e.berth = t;
      const n = bankQuote(e, t);
      if (e.map.expedition) {
        e.lugUp && ae(e, "quay"),
          (e.drogue || e.drogueRig) && Ut(e, "quay"),
          e.rollerShoe && U(e, "quay"),
          e.rollerUsed && delete e.rollerUsed,
          e.skimNet && Ot(e, "quay"),
          e.skimSpent && delete e.skimSpent,
          e.liftBag && St(e, "quay"),
          (void 0 !== e.stropArmed || e.stropOn) && ie(e, "quay"),
          e.stropSpent && delete e.stropSpent;
        const t =
          e.warrant &&
          (function (e) {
            const t = ue(e),
              n = e.warrant;
            if (n && t && !(n.stage >= 2) && !n.failed)
              return t.failed || 1 !== e.cargo.length || e.cargo[0].id !== t.ids[n.stage]
                ? ((n.failed = !0), "Warrant void. This unload still pays normally.")
                : (n.stage++,
                  1 === n.stage ? t.name + " warrant: first receipt filed. Find freight marked 2." : void 0);
          })(e);
        e.packetWatch?.aboard && ((e.packetWatch.done = !0), delete e.packetWatch.aboard),
          e.packetOrder && _e(e, "quay"),
          e.turnRun && Ge(e, "quay"),
          n.soundingBonus && (e.soundingFiled = !0),
          e.soundingRun && delete e.soundingRun,
          e.soundingReceipt && delete e.soundingReceipt,
          e.sweepRun && delete e.sweepRun,
          e.blockHaul && delete e.blockHaul,
          e.snatchBlock && delete e.snatchBlock,
          e.passKinds && delete e.passKinds,
          e.handHooks && delete e.handHooks,
          e.longLead && delete e.longLead,
          Zt(e, "backhaul") && (e.lastKinds = [...new Set(e.cargo.map((e) => e.kind))]),
          n.backhaulBonus && (e.backhaulPaid = !0),
          e.hipSide && (delete e.hipSide, delete e.hipContact),
          e.crossbeam && delete e.crossbeam,
          e.pushFork && delete e.pushFork,
          e.forkContact && delete e.forkContact,
          e.outboundPins &&
            (delete e.outboundPins, delete e.leadReach, delete e.leadAnchor, delete e.leadNumber),
          delete e.gathered,
          (e.paidLot = P(e));
        const r = e.cargo.length;
        return (
          (e.deposited += n.total),
          e.trips++,
          (e.delivered += r),
          (e.cargo = []),
          n.manifestBonus && (e.manifestPaid = !0),
          tn(e, "deposit", {
            amount: n.total,
            count: r,
            bonus: n.surveyBonus || 0,
            ...(n.pilotFare ? { pilotFare: n.pilotFare } : {}),
            ...(n.soundingBonus ? { soundingBonus: n.soundingBonus } : {}),
            ...(n.manifestBonus ? { manifestBonus: n.manifestBonus } : {}),
            ...(n.berthBonus ? { berthBonus: n.berthBonus } : {}),
            ...(n.backhaulBonus ? { backhaulBonus: n.backhaulBonus } : {}),
            ...(n.warrantBonus ? { warrantBonus: n.warrantBonus } : {}),
            ...(t ? { warrantNote: t } : {}),
          }),
          !0
        );
      }
      (e.fuelBonus = n.fuelBonus),
        n.surveyBonus && (e.surveyBonus = n.surveyBonus),
        (e.score = n.total),
        (e.bonus = n.bonus),
        (e.pairBonus = n.pairBonus),
        (e.cashCount = e.cargo.length + (e.tickets?.length || 0));
    }
    e.map.expedition &&
      ((e.forfeit = on(e, !1).total),
      (e.cargo = []),
      (e.score = e.deposited),
      e.hipSide && (delete e.hipSide, delete e.hipContact)),
      e.cradleWork && delete e.cradleWork,
      e.drumWork && delete e.drumWork,
      e.longLead && delete e.longLead,
      e.snatchBlock && delete e.snatchBlock,
      e.blockHaul && delete e.blockHaul,
      e.soundingRun && delete e.soundingRun,
      e.soundingReceipt && delete e.soundingReceipt,
      e.sweepRun && delete e.sweepRun,
      e.handWork && delete e.handWork,
      e.handHooks && delete e.handHooks,
      e.tongsWork && delete e.tongsWork,
      e.lugUp && delete e.lugUp,
      void 0 !== e.stropArmed && delete e.stropArmed,
      e.stropOn && delete e.stropOn,
      e.stropSpent && delete e.stropSpent,
      e.ferryRun && delete e.ferryRun,
      e.ferryWash && delete e.ferryWash,
      e.guyFast && delete e.guyFast;
    for (const t of e.flights || []) t.check && delete t.check;
    e.turnRun && delete e.turnRun,
      e.turnCleat && delete e.turnCleat,
      e.packetOrder && delete e.packetOrder,
      e.packetWatch && delete e.packetWatch,
      e.shuntWork && delete e.shuntWork,
      e.collarJob && delete e.collarJob,
      e.beamWork && delete e.beamWork,
      e.crossbeam && delete e.crossbeam,
      e.handoffWork && delete e.handoffWork,
      e.mooredTow && delete e.mooredTow,
      e.forkWork && delete e.forkWork,
      e.pushFork && delete e.pushFork,
      e.forkContact && delete e.forkContact,
      e.skimNet && delete e.skimNet,
      e.liftWork && delete e.liftWork,
      e.liftBag && delete e.liftBag,
      e.poleNeutral && delete e.poleNeutral,
      e.quantRig && delete e.quantRig,
      e.rollerShoe && delete e.rollerShoe,
      e.rollerUsed && delete e.rollerUsed,
      e.quantUsed && delete e.quantUsed,
      e.drogueRig && delete e.drogueRig,
      e.drogue && delete e.drogue,
      e.drogueUsed && delete e.drogueUsed,
      e.boomBrakeRig && delete e.boomBrakeRig,
      e.boomBrake && delete e.boomBrake;
    const n = e.highlineLift?.c || (e.highlineArrival && e.floats.find((t) => t.id === e.highlineArrival.id));
    return (
      n && (e.highlineUnrecovered = n.v),
      e.highlineRig && delete e.highlineRig,
      e.highlineLift && delete e.highlineLift,
      e.highlineArrival && delete e.highlineArrival,
      e.scullSet && delete e.scullSet,
      e.scullNeutral && delete e.scullNeutral,
      e.sluiceCrank && delete e.sluiceCrank,
      e.sluiceOpen && delete e.sluiceOpen,
      e.sluiceResetAt && delete e.sluiceResetAt,
      e.sluiceScrape && delete e.sluiceScrape,
      (e.phase = "over"),
      (e.reason = t),
      tn(e, "result", { reason: t }),
      !0
    );
  }
  function pn(e) {
    const t = e.cargo.at(-1),
      n = t?.cradled ? null : t,
      r = e.b;
    return n ? { x: n.x, y: n.y } : { x: r.x - 17 * Math.cos(r.a), y: r.y - 17 * Math.sin(r.a) };
  }
  function fn(e, t, n) {
    return e.rocks.find(([e, r, a]) => Math.hypot(t.x - e, t.y - r) < a + n);
  }
  function gn(e, t) {
    if ("rock" === t) {
      if (e.rockContact) return;
      e.rockContact = !0;
    }
    if (e.cool > 0) return;
    let n = 0;
    if (e.map.expedition)
      for (const t of e.cargo) {
        const r = t.v;
        (t.v = Math.max(1, r - Math.max(1, Math.round((r * (10 - Zt(e, "fender"))) / 100)))), (n += r - t.v);
      }
    const r = !!e.packetWatch?.aboard;
    r && ((e.packetWatch.done = !0), delete e.packetWatch.aboard),
      e.hull--,
      (e.cool = 1.15),
      tn(e, "bump", { source: t, damage: n }),
      r && tn(e, "pilotUnpaid"),
      0 === e.hull && ((e.wreckSource = t), hn(e, "wreck"));
  }
  function mn(e, t) {
    return ((t.x - e.x) / e.rx) ** 2 + ((t.y - e.y) / e.ry) ** 2 <= 1;
  }
  function kn(e) {
    const t = e.map.pan;
    if (!t) return null;
    const n = (1e3 * Math.max(0, e.t) + 1e-4) % (1e3 * t.period),
      r = n < 1e3 * t.high,
      a = (e) => mn(t, e),
      o = a(e.b) || e.cargo.some(a),
      i = Zt(e, "pansling"),
      s = i && e.cargo.every((t) => "crate" === t.kind || "sack" === t.kind || e.liftBag?.id === t.id) ? i : 0,
      l = !r && o && e.cargo.length >= t.minLoad + s,
      d =
        l && !e.liftBag && e.cargo.length >= 2 && e.cargo.length <= 4 && 1 === e.cargo.filter(Mt).length
          ? Zt(e, "panshoes")
          : 0;
    return {
      high: r,
      inPan: o,
      held: l,
      seconds: Math.ceil((1e3 * (r ? t.high : t.period) - n) / 1e3),
      ...(d ? { shoes: d } : {}),
    };
  }
  function bn(e) {
    const t = Zt(e, "patch");
    return t &&
      "run" === e.phase &&
      e.map.expedition &&
      1 === e.hull &&
      e.trips > 0 &&
      !e.cargo.length &&
      !e.patchUsed &&
      e.map.docks.some((t) => c(e.b, t) < t.r)
      ? t
      : 0;
  }
  (e.Towline = {
    drogueGuide: jt,
    salvageMachinery: function (e) {
      return "boom" === e.map.id && Zt(e, "boombrake")
        ? { wheels: Lt, brake: e.boomBrake, rig: e.boomBrakeRig }
        : "lantern" === e.map.id && Zt(e, "highline")
          ? { pads: Tt, rig: e.highlineRig, lift: e.highlineLift, arrival: e.highlineArrival }
          : null;
    },
    boomBrakeGuide: At,
    highlineGuide: Nt,
    W: 800,
    H: 600,
    ROUND: t,
    MARKS: O,
    FERRY_FUEL: 50,
    DOCK: r,
    ROCKS: a,
    SALVAGE: o,
    MAPS: s,
    BELL_PAIR: 45,
    KIT: g,
    EXTRAS: m,
    JOBS: l,
    canSailReach: W,
    loadProgress: C,
    restartProgress: function (e) {
      return { ...C("{}"), sound: e.sound };
    },
    outfit: function (e, t) {
      if (!R(t) || e.equipped === t) return !1;
      if ("stock" !== t && !e.owned.includes(t)) {
        if (e.purse < g[t].price) return !1;
        (e.purse -= g[t].price), e.owned.push(t);
      }
      return (e.equipped = t), !0;
    },
    creditBank: function (e, t) {
      if (
        t.map.expedition ||
        "over" !== t.phase ||
        "bank" !== t.reason ||
        t.credited ||
        t.score <= 0 ||
        !y(e, t.map.id)
      )
        return 0;
      (t.credited = !0), (e.purse = Math.min(Number.MAX_SAFE_INTEGER, e.purse + t.score));
      const n = "cutwater" === t.map.id ? "reachBest" : "best";
      if (
        (b(t.map.id)
          ? (function (e, t) {
              const n = e.map.id;
              (t.slingBest ||= { slingwater: 0, fiddler: 0 }),
                (t.slingStamps ||= []),
                (t.slingBest[n] = Math.max(t.slingBest[n] || 0, e.score)),
                e.tickets.length && !t.slingStamps.includes(n) && (t.slingStamps.push(n), (e.slingStamp = n));
            })(t, e)
          : OW_SINGLE[t.map.id]
            ? ((e.harbourBest ||= {})[t.map.id] = Math.max(e.harbourBest[t.map.id] || 0, t.score))
            : (e[n] = Math.max(e[n], t.score)),
        "cutwater" === t.map.id &&
          "rail" === t.berth?.id &&
          t.cashCount >= 4 &&
          3 === t.hull &&
          0 === t.dropped &&
          ((t.railTime = Math.max(1, Math.ceil(10 * t.t - 1e-9))),
          (t.railRecord = !e.railBest || t.railTime < e.railBest),
          t.railRecord && (e.railBest = t.railTime)),
        "gale" === t.map.id && 3 === t.hull && 0 === t.dropped)
      ) {
        const n = [
            t.pairBonus > 0,
            t.cargo.length >= 4 && t.cargo.filter((e) => "motor" === e.kind).length >= 2,
          ],
          r = l.find((t, r) => n[r] && !e.contracts.includes(t));
        r && (e.contracts.push(r), e.contracts.sort(), (t.stamp = r));
      }
      return T(e, t, P(t)), t.score;
    },
    creditDeposit: function (e, t) {
      if (!t.map.expedition || !y(e, t.map.id) || !Number.isSafeInteger(t.deposited) || t.deposited <= t.posted)
        return 0;
      const n = t.deposited - t.posted;
      return (
        (e.purse = Math.min(Number.MAX_SAFE_INTEGER, e.purse + n)),
        (e.surveyBest ||= { cable: 0, lantern: 0 }),
        (e.surveyBest[t.map.id] = Math.max(e.surveyBest[t.map.id] || 0, t.deposited)),
        (t.posted = t.deposited),
        t.paidLot && T(e, t, t.paidLot),
        n
      );
    },
    rollerGuide: D,
    quantGuide: z,
    scullGuide: $,
    sluiceGuide: V,
    sluiceMarks: X,
    lugGuide: re,
    stropGuide: oe,
    ferryChart: Ie,
    ferryGuide: qe,
    guyGuide: Ee,
    slipGuy: je,
    springTurnGuide: ze,
    packetGuide: Je,
    packetPose: Ye,
    sweepGuide: Be,
    soundingGuide: Ae,
    soundingMarks: (e) => (Zt(e, "soundlead") && "run" === e.phase && Le[e.map.id]) || null,
    blockGuide: ye,
    pawlGuide: xe,
    cradleGuide: ve,
    drumGuide: Se,
    keeperStatus: Xe,
    handTarget: Ve,
    tongsGuide: et,
    shuntGuide: nt,
    collarGuide: ot,
    collarCargo: at,
    crossbeamGuide: pt,
    handoffGuide: ft,
    pushForkGuide: bt,
    cutawayGuide: wt,
    liftGuide: vt,
    skimGuide: Wt,
    towRest: Gt,
    quarterGuide: ke,
    sternGuide: ge,
    grapnelTarget: _t,
    warrantStatus: ue,
    signWarrant: function (e, t) {
      const n = ue(e);
      return (
        !(
          !n?.editable ||
          (0 !== t && 1 !== t) ||
          !n.terms[t].ids.every((t) => e.floats.some((e) => e.id === t))
        ) &&
        ((e.warrant = { pick: t, plan: n.terms[t], stage: 0 }),
        tn(e, "warrantStart", { label: n.terms[t].name }),
        !0)
      );
    },
    sortingStatus: de,
    toggleSort: function (e, t) {
      const n = de(e);
      if (!n?.editable || !rn.includes(t)) return !1;
      const r = n.passed.indexOf(t);
      if (r >= 0) n.passed.splice(r, 1);
      else {
        if (!(n.passed.length < n.limit)) return !1;
        n.passed.push(t);
      }
      return n.passed.length ? (e.passKinds = n.passed) : delete e.passKinds, !0;
    },
    kedgeOrder: pe,
    benchOrder: fe,
    requestYard: function (e, t) {
      if ("stormDrogue" === t) {
        const t = jt(e);
        if (!t?.ready) return !1;
        if ("offer" !== t.mode) return Ut(e, "recover");
        const n = Et(e);
        return (
          (e.b.speed = 0), (e.drogueRig = { id: n.id, left: 1.25, seconds: t.seconds }), tn(e, "drogueRig"), !0
        );
      }
      if (e.drogueRig || e.drogue) return !1;
      const n = (function (e, t) {
        if ("rollerOff" === t) return U(e, "hand");
        if ("quantOff" === t) return G(e, "hand");
        if ("rollerPort" === t || "rollerStarboard" === t) {
          const n = D(e);
          return !(
            !n ||
            "offer" !== n.mode ||
            ((e.rollerShoe = {
              mode: "armed",
              side: "rollerPort" === t ? -1 : 1,
              left: (n.arc * Math.PI) / 180,
              clock: 10,
            }),
            tn(e, "rollerArm"),
            0)
          );
        }
        if ("quantPole" === t) {
          const t = z(e);
          return !(
            !t ||
            "offer" !== t.mode ||
            ((e.quantUsed = !0),
            (e.quantRig = { left: t.count, side: -1, a: e.b.a, beat: 0, drive: 0, neutral: !1 }),
            (e.b.speed = 0),
            tn(e, "quantSet"),
            0)
          );
        }
        return null;
      })(e, t);
      if (null !== n) return n;
      if ("boomBrake" === t)
        return (function (e) {
          const t = At(e);
          return (
            !!t?.ready &&
            ("rig" === t.mode
              ? (delete e.boomBrakeRig, tn(e, "brakeBoomCancel"), !0)
              : ((e.boomBrakeRig = { idx: t.idx, left: 1, duration: t.seconds }),
                (e.b.speed = 0),
                tn(e, "brakeBoomRig"),
                !0))
          );
        })(e);
      if ("highlineDerrick" === t)
        return (function (e) {
          const t = Nt(e);
          if (!t?.ready) return !1;
          if ("rig" === t.mode) return delete e.highlineRig, tn(e, "highlineCancel"), !0;
          const n = Ht(e, t.idx);
          return (
            !!n &&
            ((e.highlineRig = { id: n.id, idx: t.idx, left: 1.4, seconds: t.seconds }),
            (e.b.speed = 0),
            tn(e, "highlineRig", { kind: n.kind }),
            !0)
          );
        })(e);
      if (e.quantRig || e.rollerShoe || e.boomBrakeRig || e.highlineRig) return !1;
      if ("liftBag" === t) {
        const t = vt(e);
        return (
          !!t?.ready &&
          (t.active
            ? St(e, "hand")
            : ((e.liftUsed = !0),
              (e.liftWork = { id: t.id, left: 2.2, air: t.air }),
              (e.b.speed = 0),
              tn(e, "liftWork"),
              !0))
        );
      }
      if ("skimOff" === t) return Ot(e, "hand");
      if ("skimPort" === t || "skimStarboard" === t) {
        const n = Wt(e),
          r = "skimPort" === t ? -1 : 1;
        return (
          !(!n?.ready || n.active || !(-1 === r ? n.port : n.starboard)) &&
          ((e.skimSpent = !0),
          (e.skimNet = { side: r, radius: n.radius, point: Rt(e.b, r), rig: 1, left: 9, count: 0 }),
          (e.b.speed = 0),
          tn(e, "skimSet", { side: r }),
          !0)
        );
      }
      if ("beamScull" === t) {
        const t = $(e);
        return (
          !!t &&
          ("work" === t.mode
            ? Y(e, "hand")
            : ((e.scullSet = { a: e.b.a, left: t.reach, clock: 6.5, neutral: !1, stroke: 0 }),
              (e.b.speed = 0),
              tn(e, "scullSet"),
              !0))
        );
      }
      if ("sluiceKey" === t) {
        const t = V(e);
        return (
          !!t &&
          ("crank" === t.mode
            ? (delete e.sluiceCrank, tn(e, "sluiceCancel"), !0)
            : !!t.ready &&
              ((e.sluiceCrank = { id: t.gate.id, left: t.work, seconds: t.work }),
              (e.b.speed = 0),
              tn(e, "sluiceCrank", { name: t.gate.name }),
              !0))
        );
      }
      if (e.scullSet || e.sluiceCrank) return !1;
      if ("lugSail" === t) {
        const t = re(e);
        return !!t && (t.up ? ae(e, "hand") : ((e.lugUp = !0), tn(e, "lugUp"), !0));
      }
      if ("rockStrop" === t) {
        const t = oe(e);
        return (
          !!t &&
          ("offer" !== t.mode ? ie(e, "hand") : ((e.stropArmed = e.cargo[0].id), tn(e, "stropArmed"), !0))
        );
      }
      if (e.skimNet || e.liftBag || e.liftWork || e.lugUp || e.stropOn || void 0 !== e.stropArmed) return !1;
      if ("ferryWire" === t) {
        const t = qe(e);
        if (!t) return !1;
        if ("on" === t.mode) return Fe(e, "hand");
        if (!t.ready) return !1;
        const n = t.far ? t.len : 0;
        return (
          (e.ferryRun = {
            u: n,
            ox: e.b.x - t.x - n * t.ux,
            oy: e.b.y - t.y - n * t.uy,
            speed: 0,
            leftPost: !1,
          }),
          (e.b.speed = 0),
          tn(e, "ferryClip"),
          !0
        );
      }
      if ("checkGuy" === t) {
        const t = Ee(e);
        return (
          !(!t || !t.ready) &&
          ("offer" !== t.mode
            ? je(e, "hand")
            : ((e.guyFast = { x: e.b.x, y: e.b.y, reach: t.reach }), (e.b.speed = 0), tn(e, "guyFast"), !0))
        );
      }
      if (e.ferryRun || e.guyFast || e.flights?.some((e) => e.check)) return !1;
      if ("breastSpring" === t) {
        const t = ze(e);
        return (
          !!t &&
          ("turn" === t.mode
            ? Ge(e, "hand")
            : !!t.ready &&
              ((e.turnRun = {
                x: t.x,
                y: t.y,
                r: t.r,
                a: Math.atan2(e.b.y - t.y, e.b.x - t.x),
                side: t.side,
                left: (t.degrees * Math.PI) / 180,
                speed: e.b.speed,
              }),
              tn(e, "turnBite"),
              !0))
        );
      }
      if ("pilotLadder" === t) {
        const t = Je(e);
        return (
          !!t &&
          ("call" === t.mode
            ? ((e.packetWatch = { at: e.t }), tn(e, "packetCalled"), !0)
            : "near" === t.mode && t.ready
              ? (delete e.packetWatch.ringUntil,
                (e.packetOrder = { hold: 0, hull: e.hull }),
                tn(e, "packetNear"),
                !0)
              : "meet" === t.mode && _e(e, "hand"))
        );
      }
      if ("pushFork" === t) {
        const t = bt(e);
        if (!t?.ready) return !1;
        const n = t.loose ? e.floats.findIndex((e) => e.id === t.id) : -1,
          r = t.loose ? e.floats[n] : e.cargo[0];
        return (
          !!r &&
          (t.loose &&
            (e.floats.splice(n, 1),
            (r.impactReady = !1),
            (r.snag = 0),
            (r.warned = !1),
            "needle" === e.map.id && (r.eyeLeg = 0),
            e.cargo.push(r),
            qt(e, r)),
          (e.forkWork = {
            id: r.id,
            seconds: t.seconds,
            left: t.seconds,
            stowing: t.stowing,
            from: { x: r.x, y: r.y },
            to: t.end,
          }),
          (e.b.speed = 0),
          tn(e, "forkWorking", { stowing: t.stowing, seconds: t.seconds }),
          !0)
        );
      }
      if (/^cutAway[123]$/.test(t))
        return (function (e, t) {
          const n = wt(e)?.choices.find((e) => e.n === t);
          if (!n) return !1;
          for (const n of e.cargo.splice(-t))
            (n.v -= yt(n)),
              (n.cool = 2.5),
              (n.cutAway = !0),
              (n.impactReady = !1),
              delete n.warned,
              delete n.snag,
              delete n.eyeLeg,
              e.floats.push(n),
              e.dropped++;
          return (e.cutUsed = !0), delete e.cutWindow, tn(e, "cutaway", { count: t, loss: n.damage }), !0;
        })(e, Number(t.at(-1)));
      if (Ue(e)) return !1;
      if ("run" !== e.phase || e.quarterWork || le(e)) return !1;
      if ("crossbeam" === t) {
        const t = pt(e);
        return (
          !!t?.ready &&
          ((e.beamWork = { ...t.plan, stowing: t.stowing, seconds: t.seconds, elapsed: 0 }),
          (e.b.speed = 0),
          tn(e, "beamStart", { stowing: t.stowing, seconds: t.seconds }),
          !0)
        );
      }
      if ("handoff" === t) {
        const t = ft(e);
        return (
          !!t?.ready &&
          ((e.handoffWork = {
            mode: t.mode,
            count: t.count,
            left: t.seconds,
            ...("park" === t.mode ? { buoy: t.buoy } : { end: t.end }),
          }),
          (e.b.speed = 0),
          tn(e, "handoffWork", { mode: t.mode, seconds: t.seconds }),
          !0)
        );
      }
      if (e.crossbeam) return !1;
      if ("tailOar" === t) {
        const t = Be(e);
        return (
          !!t &&
          (t.active
            ? (We(e, "hand"), !0)
            : ((e.sweepRun = { id: e.cargo.at(-1).id, a: e.b.a, left: 5, blade: 0 }), tn(e, "sweepOn"), !0))
        );
      }
      if ("leadBook" === t) {
        const t = Ae(e);
        return (
          !!t &&
          ("work" === t.mode
            ? t.n
              ? Ce(e)
              : He(e, "hand")
            : !("offer" !== t.mode || !t.ready) &&
              ((e.soundingRun = { id: t.id, n: 0, hold: 0 }), tn(e, "leadLowered"), !0))
        );
      }
      if (e.sweepRun || e.soundingRun) return !1;
      if ("block" === t) {
        const t = ye(e);
        return (
          !!t &&
          (t.on
            ? (we(e, "slipped"), !0)
            : ((e.snatchBlock = { x: t.x, y: t.y, id: t.id, length: t.length }), tn(e, "blockOn"), !0))
        );
      }
      if (e.snatchBlock) return !1;
      if ("keeper" === t) {
        const t = Xe(e);
        return (
          !!t?.ready &&
          (t.closed ? delete e.handHooks : (e.handHooks = !0),
          (e.b.speed = 0),
          tn(e, "keeperSet", { closed: !t.closed }),
          !0)
        );
      }
      if ("tongs" === t) {
        const t = et(e);
        return (
          !!t?.ready &&
          ((e.tongsWork = { id: t.target, fee: t.fee, inset: t.inset, left: t.seconds }),
          (e.b.speed = 0),
          tn(e, "tongsStart", { fee: t.fee }),
          !0)
        );
      }
      if ("shunt" === t) {
        const t = nt(e);
        return (
          !!t?.ready &&
          ((e.shuntWork = { ...t.plan, elapsed: 0 }),
          (e.b.speed = 0),
          tn(e, "shuntStart", { seconds: t.seconds }),
          !0)
        );
      }
      if ("collar" === t) {
        const t = ot(e);
        if (!t?.ready) return !1;
        const n = e.cargo[0];
        return (
          (e.collarJob = { id: n.id, x: n.x, y: n.y, aim: t.aim, left: t.seconds, seconds: t.seconds }),
          (e.b.speed = 0),
          tn(e, "collarStart", { seconds: t.seconds }),
          !0
        );
      }
      if ("pawl" === t) {
        const t = xe(e);
        return !!t && ((e.spring.pawl = { seconds: t.seconds, left: t.seconds }), tn(e, "pawl"), !0);
      }
      if ("cradle" === t) {
        const t = ve(e);
        if (!t?.ready) return !1;
        const n = e.cargo[0];
        return (
          (e.cradleWork = { id: n.id, x: n.x, y: n.y, seconds: t.seconds, elapsed: 0 }),
          (e.b.speed = 0),
          tn(e, "cradleStart", { seconds: t.seconds }),
          !0
        );
      }
      if ("drumline" === t) {
        const t = Se(e);
        return (
          !!t?.ready &&
          ((e.drumWork = { left: 1.2, out: !t.long, reach: t.reach }),
          (e.b.speed = 0),
          tn(e, "drumStart", { out: !t.long }),
          !0)
        );
      }
      if ("quarters" === t) {
        const t = ke(e);
        return (
          !!t?.ready &&
          ((e.quarterWork = { seconds: t.seconds, elapsed: 0 }), (e.b.speed = 0), tn(e, "quarters"), !0)
        );
      }
      if ("astern" === t) {
        const t = ge(e);
        return !!t && ((e.sternLeft = t.range), (e.b.speed = 0), tn(e, "astern"), !0);
      }
      if ("warp" === t && !e.kedgeLine) {
        const t = pe(e);
        return !!t?.ready && ((e.kedgeLine = { x: t.x, y: t.y }), (e.b.speed = 0), tn(e, "kedgeStart"), !0);
      }
      if ("bench" === t && !e.benchWork) {
        const t = fe(e);
        return (
          !!t?.ready &&
          ((e.benchWork = { donor: t.donor, left: 2.5 }), (e.b.speed = 0), tn(e, "benchStart"), !0)
        );
      }
      return !1;
    },
    deckGuide: Xt,
    workDeck: function (e) {
      const t = Xt(e);
      if (!t || !t.ready) return !1;
      if ("handpick" === t.id)
        return (
          (e.handWork = { id: t.target, left: t.seconds, seconds: t.seconds }),
          (e.b.speed = 0),
          tn(e, "handStart", { seconds: t.seconds }),
          !0
        );
      if ("grapnel" === t.id)
        return (e.grapnelLine = { id: t.target, windup: 0.32 }), (e.b.speed = 0), tn(e, "grapnelOut"), !0;
      const n = e.cargo.at(-1);
      return "unlash" === t.id
        ? (delete e.hipSide, delete e.hipContact, (n.impactReady = !1), tn(e, "unlash"), !0)
        : "lash" === t.id
          ? ((e.hipSide = t.side),
            Object.assign(n, $t(e.b, n, t.side), { a: e.b.a, impactReady: !1 }),
            tn(e, "lash", { side: t.side }),
            !0)
          : (e.cargo.pop(),
            (n.staged = !0),
            (n.clearedBuoy = c(e.b, n) > 65),
            (n.cool = 0.5),
            (n.snag = 0),
            (n.warned = !1),
            (n.impactReady = !1),
            delete n.eyeLeg,
            e.floats.push(n),
            tn(e, "stage", { kind: n.kind, amount: n.v }),
            !0);
    },
    boomReading: Vt,
    plottedIntercepts: function (e) {
      return "run" !== e.phase || !e.boomFix || e.b.speed <= 8
        ? []
        : e.boomFix.marks
            .filter((t) => t.due > e.t && e.floats.some((e) => e.eddy && e.id === t.id))
            .map((t) => ({
              id: t.id,
              x: t.x,
              y: t.y,
              horizon: t.horizon,
              left: Math.max(1, Math.ceil(t.due - e.t)),
            }));
    },
    panSounding: kn,
    sitsOnPan: mn,
    towLimit: nn,
    skillBoard: j,
    buySkill: function (e, t) {
      const n = j(e).find((e) => e.id === t);
      return (
        !(!n?.canBuy || !Number.isSafeInteger(e.purse)) &&
        ((e.purse -= n.nextPrice), (e.skills = { ...e.skills, [t]: n.rank + 1 }), !0)
      );
    },
    applySkills: function (e, t) {
      if ("ready" !== e.phase) return e;
      const n = {};
      for (const e of N) {
        const r = q(t, e);
        r && E(e, t) && (n[e.id] = e.values[r - 1]);
      }
      return Object.keys(n).length ? (e.skillEffects = Object.freeze(n)) : delete e.skillEffects, e;
    },
    fitPath: function (e, t) {
      return !(!e || !H.includes(t)) && ((e.skillPath = t), !0);
    },
    PATHS: H,
    canSailPort: y,
    portBest: portRecord,
    castGuide: S,
    castOff: function (e) {
      if ("run" !== e.phase || !e.map.sling || !e.spring || e.spring.pawl) return !1;
      const t = e.spring,
        n = t.c,
        { vx: r, vy: a } = v(e);
      if (
        (e.flights.push({
          c: n,
          x: n.x,
          y: n.y,
          vx: r,
          vy: a,
          age: 0,
          a: Math.atan2(a, r),
          r: n.r,
          kind: n.kind,
          marked: !0,
          ...(t.collared ? { collared: !0 } : {}),
        }),
        e.guyFast)
      ) {
        const r = e.guyFast;
        if ((delete e.guyFast, !t.collared)) {
          e.flights.at(-1).check = { ...r, rest: Math.min(r.reach - 8, c(r, n) + 8) };
        }
      }
      return (e.spring = null), tn(e, "castOff", { name: e.map.sling.freight }), !0;
    },
    patchGuide: function (e) {
      const t = bn(e);
      if (!t) return null;
      const n = e.patchHold || 0,
        r = t - n;
      return { duration: t, left: Math.ceil(r - 1e-8), working: n > 0, late: e.map.round - e.t <= r + 1e-6 };
    },
    newRun: function (e = "stock", t = "gale", r) {
      const a = (function (e, t) {
        if (!Number.isSafeInteger(t)) return e;
        const r = (e) => () => {
            let t = (e = (e + 1831565813) >>> 0);
            return (
              (t = Math.imul(t ^ (t >>> 15), 1 | t)),
              (t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)),
              ((t ^ (t >>> 14)) >>> 0) / 4294967296
            );
          },
          a = r(t >>> 0),
          o = r((2811153989 ^ t) >>> 0),
          i = new Set((e.eddies || []).map((e) => e.id));
        e.sling && i.add(e.sling.markedId), "gale" === e.id && i.add(0);
        const s = e.salvage,
          l = s.map(([e, t]) => ({ x: e, y: t })),
          d = s.slice(),
          u = [],
          h = [];
        for (let t = 0; t < s.length; t++) i.has(t) || (c(e.spawn, l[t]) < 340 ? u : h).push(t);
        const g = Math.max(...Object.values(p)),
          m = 2 * g + 13,
          k = Math.max(g, f) + 6,
          b = [],
          y = (t, n, r) =>
            Yt(e, r, k) &&
            c(r, e.spawn) > g + f + 30 &&
            !e.docks.some((e) => c(r, e) < e.r + g + 12) &&
            waterlineClear(e, r, g) &&
            waterlineFreightPool(e, t, r) &&
            !e.rocks.some(([e, t, a]) => x(n, r, e, t, a + k) <= 1) &&
            (!e.divide || r.y < e.divide == n.y < e.divide) &&
            (!e.pan || mn(e.pan, r) === mn(e.pan, n)) &&
            ("needle" !== e.id || [675, 925, 1050].every((e) => r.x < e == n.x < e)) &&
            !l.some((e, n) => n !== t && c(r, e) < m) &&
            !b.some((e) => c(r, e) < m),
          w = l.map((t, r) => {
            if (i.has(r)) return t;
            const o = e.expedition ? 164 : 112;
            let s = null;
            for (let i = 0; i < 42; i++) {
              const l = a() * n,
                d = o * (i < 34 ? 0.42 + 0.58 * a() : 0.19 + 0.23 * a()),
                u = { x: Math.round(t.x + Math.cos(l) * d), y: Math.round(t.y + Math.sin(l) * d) };
              if (y(r, t, u) && !(c(t, e.spawn) < 340 && c(u, e.spawn) > 365)) {
                s = u;
                break;
              }
            }
            const l = s || t;
            return b.push(l), l;
          });
        const pools = e.core
          ? [u, h].flatMap((ids) => [
              ids.filter((id) => !e.core.includes(id)),
              ids.filter((id) => e.core.includes(id)),
            ])
          : [u, h];
        for (const e of pools) {
          let t = e.slice();
          for (let e = t.length - 1; e > 0; e--) {
            const n = Math.floor(a() * (e + 1));
            [t[e], t[n]] = [t[n], t[e]];
          }
          const n = (t) => e.reduce((e, n, r) => e + (c(l[n], w[t[r]]) >= 100), 0);
          let r = n(t);
          if (r < Math.min(3, e.length - 1))
            for (let a = 1; a < e.length; a++) {
              const o = e.slice(a).concat(e.slice(0, a)),
                i = n(o);
              i > r && ((t = o), (r = i));
            }
          for (let n = 0; n < e.length; n++) {
            const r = e[n],
              { x: a, y: i } = w[t[n]],
              [, , l, c] = s[r],
              u = Math.floor((30 * l) / 100),
              h = l + Math.floor(o() * (2 * u + 1)) - u;
            d[r] = Object.freeze([a, i, h, c]);
          }
        }
        return Object.freeze({ ...e, salvage: Object.freeze(d) });
      })(Object.hasOwn(s, t) ? s[t] : s.gale, r);
      return (function (e) {
        if (e.map.eddies)
          for (const t of e.map.eddies) {
            const n = e.floats[t.id];
            (n.timber = !0), (n.eddy = t), en(n, 0);
          }
        return e.map.sling
          ? ((e.flights = []),
            (e.spring = null),
            (e.tickets = []),
            (e.slingStamp = ""),
            (e.floats[e.map.sling.markedId].marked = !0),
            e)
          : e;
      })({
        map: a,
        phase: "ready",
        t: 0,
        b: { ...a.spawn, speed: 0 },
        cargo: [],
        floats: a.salvage.map(([e, t, n, r], a) => ({ x: e, y: t, v: n, kind: r, id: a, r: p[r], cool: 0 })),
        hull: 3,
        cool: 0,
        score: 0,
        bonus: 0,
        pairBonus: 0,
        fuelBonus: 0,
        events: [],
        dropped: 0,
        reason: "",
        wreckSource: "",
        cashCount: 0,
        kit: R(e) ? e : "stock",
        credited: !1,
        berth: null,
        stamp: "",
        railTime: 0,
        railRecord: !1,
        ...(a.expedition ? { deposited: 0, delivered: 0, trips: 0, posted: 0, forfeit: 0 } : {}),
      });
    },
    start: function (e) {
      return "ready" === e.phase && (e.phase = "run"), e;
    },
    step: function (e, n, r = {}) {
      if ("run" !== e.phase) return e;
      (n = d(n, 0, 0.05)), OW_SHARKS(e, n), (e.t += n), (e.cool = Math.max(0, e.cool - n));
      const a = e.map.round || t;
      if (e.t >= a - 1e-6) return (e.t = a), hn(e, "time"), e;
      const o = e.b,
        i = e.cargo.length,
        s = g[e.kit],
        l = e.map,
        { w: p, h: m } = l;
      e.rockContact && !ee(e, o, 14) && delete e.rockContact;
      const k = o.x,
        b = o.y,
        y = o.a,
        M = !!e.skimNet,
        v = !!e.liftBag || !!e.liftWork;
      e.poleNeutral &&
        ((r.brake || Math.hypot(+r.x || 0, +r.y || 0) < 0.18) && delete e.poleNeutral,
        (r = { ...r, x: 0, y: 0 }));
      const S = e.rollerShoe,
        R = !!e.quantRig;
      S && (r.brake || ("armed" === S.mode && (S.clock -= n) <= 0)) && U(e, r.brake ? "brake" : "window");
      const B = "riding" === e.rollerShoe?.mode,
        W = r;
      (B || R) && (r = {}),
        e.scullNeutral &&
          ((r.brake || Math.hypot(+r.x || 0, +r.y || 0) < 0.13) && delete e.scullNeutral,
          (r = { ...r, x: 0, y: 0 }));
      const O = !!e.drogue || !!e.drogueRig,
        L = (function (e, t, n) {
          const r = e.drogueRig || e.drogue;
          if (!r) return !1;
          const a = Et(e, r.id);
          if (n.brake || !a || (e.drogueRig && Math.hypot(+n.x || 0, +n.y || 0) > 0.18))
            return Ut(e, n.brake ? "recover" : a ? "clear" : "tow"), !1;
          if (((r.left -= t), r.left <= 1e-7)) {
            if (e.drogueRig) {
              const t = Dt(a, e.cargo.at(-2));
              return (
                delete e.drogueRig,
                Qt(e.map, a, t, 8)
                  ? ((e.drogueUsed = !0),
                    (e.drogue = { id: r.id, left: r.seconds, pull: 0 }),
                    tn(e, "drogueSet"),
                    !0)
                  : (tn(e, "drogueEnd", { reason: "foul" }), !1)
              );
            }
            return Ut(e, "time"), !1;
          }
          return !!e.drogueRig;
        })(e, n, r);
      L && (r = {});
      const T =
        !(!e.boomBrakeRig && !e.highlineRig) &&
        (function (e, t, n) {
          const r = !!e.boomBrakeRig || !!e.highlineRig,
            a = n.brake || Math.hypot(+n.x || 0, +n.y || 0) > 0.17;
          if (e.boomBrakeRig) {
            const n = e.boomBrakeRig,
              r = Lt[n.idx],
              o = e.floats.find((e) => e.id === r.id);
            a || e.cargo.length || !Pt(e, r, o) || c(e.b, r) > 34
              ? (delete e.boomBrakeRig, tn(e, "brakeBoomCancel"))
              : (n.left -= t) <= 1e-7 &&
                (delete e.boomBrakeRig,
                (e.boomBrakeUsed = !0),
                (e.boomBrake = { idx: n.idx, id: r.id, left: n.duration }),
                e.boomFix && (e.boomFix.marks = e.boomFix.marks.filter((e) => e.id !== r.id)),
                tn(e, "brakeBoomSet", { name: r.name, seconds: n.duration }));
          }
          if (e.highlineRig) {
            const n = e.highlineRig,
              r = Ht(e, n.idx);
            if (a || r?.id !== n.id) delete e.highlineRig, tn(e, "highlineCancel");
            else if ((n.left -= t) <= 1e-7) {
              const t = e.cargo.pop();
              delete t.eyeLeg,
                (t.impactReady = !1),
                delete e.highlineRig,
                (e.highlineUsed = !0),
                (e.highlineLift = {
                  c: t,
                  from: { x: t.x, y: t.y },
                  idx: n.idx,
                  seconds: n.seconds,
                  elapsed: 0,
                  height: 0,
                }),
                tn(e, "highlineSent", { kind: t.kind, to: Tt[1 - n.idx].name });
            }
          }
          return r;
        })(e, n, r);
      T && (r = {});
      const P = !!e.scullSet,
        C = (function (e, t, n) {
          if (!_(e)) return !1;
          for (const t of Q) {
            const n = e.sluiceOpen?.[t.id];
            if (!n || e.t + 1e-7 < n.until) continue;
            const r = (e, n) => Math.abs(e.x - t.x) <= 3 + n + 0.25 && Math.abs(e.y - t.y) <= t.half + n;
            r(e.b, f) ||
              e.cargo.some((e) => r(e, 0.77 * e.r)) ||
              (delete e.sluiceOpen[t.id],
              ((e.sluiceResetAt ||= {})[t.id] = e.t + 2.4),
              Math.abs(e.b.x - t.x) < 160 &&
                Math.abs(e.b.y - t.y) < 112 &&
                tn(e, "sluiceShut", { name: t.name }));
          }
          const r = e.sluiceCrank;
          return (
            !!r &&
            (n.brake || Math.hypot(+n.x || 0, +n.y || 0) > 0.18
              ? (delete e.sluiceCrank, tn(e, "sluiceCancel"), !1)
              : ((r.left -= t) <= 1e-7 &&
                  (delete e.sluiceCrank,
                  ((e.sluiceOpen ||= {})[r.id] = { until: e.t + Zt(e, "sluicekey") }),
                  tn(e, "sluiceOpen", {
                    name: Q.find((e) => e.id === r.id).name,
                    seconds: Zt(e, "sluicekey"),
                  })),
                !0))
          );
        })(e, n, r),
        H = r;
      (P || C) && (r = {}), e.lugUp && r.brake && ae(e, "brake");
      let N = !1;
      if (
        (e.stropOn &&
          ((N = (function (e, t, n) {
            const r = e.stropOn,
              a = e.cargo[0];
            if (!r) return !1;
            if (!a || a.id !== r.id) return ie(e, "lost"), !1;
            if (n.brake) return ie(e, "hand"), !1;
            if (((r.left -= t), (e.b.speed = 0), r.left <= 0 || r.arc < 1e-7)) return ie(e, "spent"), !1;
            const o = d(Number(n.x) || 0, -1, 1);
            if (Math.abs(o) < 0.18) return (r.neutral = !0), !0;
            if (!r.neutral) return !0;
            const i = Math.sign(o) * Math.min(r.arc, ((47 * t) / r.r) * Math.abs(o)),
              s = r.a + i,
              l = { x: r.x + r.r * Math.cos(s), y: r.y + r.r * Math.sin(s) };
            if (
              !Yt(e.map, l, 0.77 * a.r) ||
              e.map.rocks.some(([e, t, n], o) => o !== r.rock && x(a, l, e, t, n + 0.77 * a.r + 0.2) <= 1) ||
              x(a, l, e.b.x, e.b.y, f + 0.85 * a.r) <= 1
            )
              return r.blocked || ((r.blocked = !0), tn(e, "stropJammed")), !0;
            delete r.blocked,
              (r.arc -= Math.abs(i)),
              (r.a = s),
              (a.x = l.x),
              (a.y = l.y),
              (a.a = s + (Math.sign(i) * Math.PI) / 2);
            const u = be(e),
              h = c(a, u),
              p = (u.x - a.x) / (h || 1),
              g = (u.y - a.y) / (h || 1);
            return (
              h > 1 &&
                Qt(e.map, { x: a.x + 1.6 * p, y: a.y + 1.6 * g }, u, 0.77 * a.r + 0.13) &&
                ie(e, "clear"),
              !0
            );
          })(e, n, r)),
          N && (r = {})),
        (e.guyFast || e.flights?.some((e) => e.check)) && (r = { ...r, x: 0, y: 0 }),
        e.turnCleat && c(e.b, e.turnCleat) > 110 && delete e.turnCleat,
        e.turnRun && r.brake && Ge(e, "brake"),
        (e.quarterWork || le(e) || e.turnRun) && (r = {}),
        e.sweepRun)
      ) {
        const t = e.sweepRun,
          a = e.cargo.at(-1)?.id !== t.id || e.cargo.some((e) => e.warned);
        if (r.brake || a || t.left <= 1e-7) We(e, r.brake ? "brake" : a ? "tow" : "watch");
        else {
          const e = d(+r.x || 0, -1, 1);
          (t.blade += d(e - t.blade, -3.5 * n, 3.5 * n)),
            (t.left -= n),
            (r = { x: 0.45 * Math.cos(t.a), y: 0.45 * Math.sin(t.a), bank: r.bank });
        }
      }
      const I = +r.x || 0,
        q = +r.y || 0,
        F = d(Math.hypot(I, q), 0, 1),
        E = Zt(e, "gatheringwinch");
      if (E) {
        const t = i >= 3 && !Re(e) && !e.sweepRun && !e.soundingRun && !e.turnRun && !e.packetOrder,
          a = t && r.brake && F <= 0.025 && o.speed <= 10,
          s = e.gathered || 0,
          l = E * n * 1.1,
          d = t ? (a ? Math.min(E, s + l) : Math.max(0, s - l)) : 0;
        a && s <= 0.5 && d > 0.5 && tn(e, "gatherLine"), d > 0 ? (e.gathered = d) : delete e.gathered;
      }
      e.sternLeft && (F > 0.025 || r.brake) && (delete e.sternLeft, (o.speed = 0));
      const j = !!e.sternLeft;
      if (F > 0.025) {
        const t = 1 + s.slowTurn * Math.max(0, 1 - o.speed / 45),
          a =
            i >= 2 &&
            r.brake &&
            o.speed <= 32 &&
            Zt(e, "quayrudder") &&
            l.docks.some((e) => c(o, e) <= e.r + 65)
              ? Zt(e, "quayrudder")
              : 0,
          p = i && r.brake ? (1 + Zt(e, "helm") / 100) * (1 + a / 100) : 1,
          f = u(I, q),
          g = ((3.95 * t * p) / (1 + i * s.turnDrag)) * n;
        (o.a += d(h(f, o.a), -g, g)), (o.a = h(o.a, 0));
      }
      const D = s.speedDrag * (i >= 2 ? 1 - Zt(e, "clutch") / 100 : 1),
        z = l.docks[0],
        K =
          i && Zt(e, "pilot") && Math.abs(h(o.a, u(z.x - o.x, z.y - o.y))) <= Math.PI / 4
            ? 1 + Zt(e, "pilot") / 100
            : 1,
        $ = l.pan && kn(e),
        J = $?.held ? 0.3 + ($.shoes || 0) / 100 : 1,
        X = r.brake ? 0 : F > 0.025 ? ((124 * s.speed * K * J) / (1 + i * D)) * (0.1 + 0.9 * F) : 0,
        V = e.lugUp ? ne(e) : null,
        te =
          "armed" === e.rollerShoe?.mode
            ? Math.min(82, X)
            : V
              ? (Zt(e, "lugrig") * V.fill * J) / (1 + i * s.speedDrag)
              : e.soundingRun
                ? Math.min(52, X)
                : e.packetOrder
                  ? r.brake
                    ? 0
                    : F > 0.025
                      ? Math.min(80, X)
                      : 63
                  : e.pushFork
                    ? Math.min(48, X)
                    : e.skimNet
                      ? Math.min(56, X)
                      : e.drogue
                        ? Math.min(58, X)
                        : e.liftBag
                          ? Math.min(66, X)
                          : X,
        re = V
          ? Math.max(42, 74 / (1 + 0.12 * i))
          : r.brake
            ? 390 * (1 + Zt(e, "brake") / 100)
            : F > 0
              ? (244 * (i ? 1 : 1 + Zt(e, "screw") / 100)) / (1 + 0.1 * i)
              : 112,
        oe = !!e.turnRun,
        de = !!e.ferryRun;
      if (R)
        !(function (e, t, n) {
          const r = e.quantRig;
          if (!r) return !1;
          if (t.brake || !kn(e)?.held || !mn(e.map.pan, e.b) || e.liftBag || e.cargo.some((e) => e.warned))
            return G(e, t.brake ? "brake" : "water"), !0;
          const a = +t.x || 0,
            o = +t.y || 0;
          if ((Math.hypot(a, o) < 0.2 && (r.neutral = !0), r.drive > 0)) {
            const t = Math.min(r.drive, n),
              a = e.b,
              o = 79 * t;
            if (
              ((r.drive -= t),
              (a.x = d(a.x + Math.cos(r.a) * o, 19, e.map.w - 19)),
              (a.y = d(a.y + Math.sin(r.a) * o, 19, e.map.h - 19)),
              (a.a = r.a),
              (a.speed = 79),
              r.drive <= 1e-7)
            ) {
              if (((r.drive = 0), (a.speed = 0), 0 === r.left)) return G(e, "clear"), !0;
              r.beat = 0;
            }
            return !0;
          }
          if (((r.beat += n), r.beat > 1.65)) return G(e, "late"), !0;
          if (!r.neutral || Math.hypot(a, o) < 0.38) return !0;
          const i = (-Math.sin(r.a) * a + Math.cos(r.a) * o) / Math.hypot(a, o);
          Math.abs(i) < 0.59 || Math.sign(i) !== r.side || r.beat < 0.4 || r.beat > 1.45
            ? G(e, "miss")
            : ((r.neutral = !1), (r.side = -r.side), r.left--, (r.drive = 0.7), tn(e, "quantPlant"));
        })(e, W, n);
      else if (B)
        !(function (e, t) {
          const n = e.rollerShoe;
          if (!n || "riding" !== n.mode) return;
          const r = Math.min(n.left, (t * n.speed) / n.radius),
            a = n.theta + n.dir * r,
            o = e.b,
            i = { x: n.x + n.radius * Math.cos(a), y: n.y + n.radius * Math.sin(a) };
          if (!Yt(e.map, i, f)) return U(e, "shore"), void (o.speed = 0);
          (o.x = i.x),
            (o.y = i.y),
            (o.a = a + (n.dir * Math.PI) / 2),
            (o.speed = n.speed),
            (n.theta = a),
            (n.left -= r),
            (n.speed = Math.max(26, n.speed - 6 * t)),
            n.left <= 1e-7 && U(e, "clear");
        })(e, n);
      else if (de) {
        if (
          ((function (e, t, n, r) {
            const a = e.ferryRun,
              o = Ie(e);
            if (!a || !o) return !1;
            const i = Math.cos(e.b.a),
              s = Math.sin(e.b.a),
              l = i * o.ux + s * o.uy,
              c = Math.max(0, -i * o.cx - s * o.cy),
              u = n.brake ? 0 : (2 * l * c * o.flow * o.max * r) / (1 + 0.1 * e.cargo.length),
              h = u > 0 ? o.len - a.u : a.u,
              p = Math.sign(u) * Math.min(Math.abs(u), Math.sqrt(92 * Math.max(0, h)));
            a.speed += d(p - a.speed, -t * (n.brake ? 130 : 46), t * (n.brake ? 130 : 46));
            const f = d(a.u + a.speed * t, 0, o.len),
              g = { x: o.x + f * o.ux + a.ox, y: o.y + f * o.uy + a.oy },
              m = { x: o.x + f * o.ux, y: o.y + f * o.uy };
            if (!Qt(e.map, e.b, g, 11.2)) return Fe(e, "ground"), gn(e, "rock"), !0;
            if (!Qt(e.map, g, m, 2.4)) return Fe(e, "line"), !0;
            const k = f - a.u;
            (e.b.x = g.x),
              (e.b.y = g.y),
              (e.b.speed = t ? Math.abs(k) / t : 0),
              f > 2 && f < o.len - 2 && (a.leftPost = !0),
              (a.u = f),
              (f <= 1e-6 || f >= o.len - 1e-6) && ((a.speed = 0), a.leftPost && Fe(e, "landing"));
          })(e, n, r, J),
          "run" !== e.phase)
        )
          return e;
      } else if (oe) {
        if (
          ((function (e, t, n) {
            const r = e.turnRun,
              a = e.b;
            if (!r) return !1;
            const o = Math.min(r.left, (Math.min(r.speed, 70 / (1 + 0.06 * e.cargo.length)) * n * t) / r.r),
              i = r.a + r.side * o,
              s = { x: r.x + r.r * Math.cos(i), y: r.y + r.r * Math.sin(i) };
            if (!Qt(e.map, a, s, 11.2))
              return (a.speed = Math.min(a.speed, 18)), Ge(e, "ground"), gn(e, "rock"), !0;
            for (const t of e.cargo) {
              if (!t.impactReady || t.cradled) continue;
              const n = f + 0.85 * t.r,
                r = s.x - a.x,
                o = s.y - a.y,
                i = t.x - a.x,
                l = t.y - a.y;
              if (Math.hypot(i, l) >= n && r * i + o * l > 0 && x(a, s, t.x, t.y, n) <= 1)
                return (a.speed = Math.min(a.speed, 18)), Ge(e, "tow"), gn(e, "tow"), !0;
            }
            Qt(e.map, s, r, 2.5)
              ? ((a.x = s.x),
                (a.y = s.y),
                (a.a = h(a.a + d(h(i + r.side * Math.PI * 0.5, a.a), 4 * -t, 4 * t), 0)),
                (a.speed = t ? (o * r.r) / t : a.speed),
                (r.a = i),
                (r.left -= o),
                r.left <= 1e-7 && Ge(e, "bight"))
              : Ge(e, "rope");
          })(e, n, J),
          "run" !== e.phase)
        )
          return e;
      } else if (P)
        !(function (e, t, n) {
          const r = e.scullSet,
            a = e.b,
            o = e.map;
          if (n.brake || r.clock <= 1e-6 || r.left <= 1e-6 || e.cargo.some((e) => e.warned))
            return void Y(e, n.brake ? "brake" : r.clock <= 1e-6 || r.left <= 1e-6 ? "reach" : "snag");
          (a.a = r.a),
            (a.speed = 0),
            (r.clock = Math.max(0, r.clock - t)),
            Math.hypot(+n.x || 0, +n.y || 0) < 0.13 && (r.neutral = !0);
          const i = -Math.sin(r.a),
            s = Math.cos(r.a),
            l = d((+n.x || 0) * i + (+n.y || 0) * s, -1, 1),
            c = r.neutral && Math.abs(l) > 0.21 ? ((Math.abs(l) - 0.21) / 0.79) * Math.sign(l) : 0;
          if (((r.stroke += d(c - r.stroke, -5 * t, 5 * t)), Math.abs(r.stroke) < 0.03))
            return void (r.stroke = 0);
          const u = d(r.stroke * (37 / (1 + 0.13 * e.cargo.length)) * t, -r.left, r.left),
            h = d(a.x + i * u, 19, o.w - 19),
            p = d(a.y + s * u, 19, o.h - 19),
            f = Math.hypot(h - a.x, p - a.y);
          (a.x = h), (a.y = p), (r.left = Math.max(0, r.left - f)), f < 0.001 && Y(e, "edge");
        })(e, n, H);
      else if (j) {
        const t = Math.min(e.sternLeft, (30 * n * J) / (1 + 0.16 * i)),
          r = Math.cos(o.a) * t,
          a = Math.sin(o.a) * t;
        (o.x = d(o.x - r, 19, p - 19)),
          (o.y = d(o.y - a, 19, m - 19)),
          (e.sternLeft -= t),
          (o.speed = n ? t / n : 0),
          (e.sternLeft <= 1e-7 || Math.hypot(o.x - k, o.y - b) + 1e-4 < t) &&
            (delete e.sternLeft, (o.speed = 0));
      } else
        (o.speed += d(te - o.speed, -re * n, re * n)),
          (o.x = d(o.x + (Math.cos(o.a) * o.speed + (V ? V.drift * Math.cos(V.down) : 0)) * n, 19, p - 19)),
          (o.y = d(o.y + (Math.sin(o.a) * o.speed + (V ? V.drift * Math.sin(V.down) : 0)) * n, 19, m - 19));
      const ce = !!e.ferryWash;
      if (
        ce &&
        ((function (e, t, n) {
          const r = e.ferryWash,
            a = n ? 165 : 105,
            o = r.speed,
            i = Math.sign(o),
            s = Math.min(t, Math.abs(o) / a),
            l = o * s - 0.5 * i * a * s * s,
            d = { x: e.b.x + r.x * l, y: e.b.y + r.y * l };
          if (!Qt(e.map, e.b, d, 11.2)) return delete e.ferryWash, void gn(e, "rock");
          (e.b.x = d.x),
            (e.b.y = d.y),
            (r.speed = o - i * a * s),
            Math.abs(r.speed) < 0.01 && delete e.ferryWash;
        })(e, n, !!r.brake),
        "run" !== e.phase)
      )
        return e;
      const ue = (function (e, t, n, r, a) {
        const o = e.kedgeLine;
        if (!o) return !1;
        if (a || Math.hypot(n, r) > 0.025) return delete e.kedgeLine, tn(e, "kedgeOff"), !1;
        const i = c(e.b, o),
          s = Math.min(Math.max(0, i - 13), (44 * t) / (1 + 0.14 * e.cargo.length));
        return (
          i > 0 && ((e.b.x += ((o.x - e.b.x) * s) / i), (e.b.y += ((o.y - e.b.y) * s) / i)),
          i - s <= 13.001 && (delete e.kedgeLine, tn(e, "kedgeOff")),
          !0
        );
      })(e, n, I, q, r.brake);
      e.sluiceScrape && Math.hypot(e.sluiceScrape.x - k, e.sluiceScrape.y - b) > 11 && delete e.sluiceScrape;
      let he = ee(e, o, f);
      if (
        (he &&
          "armed" === e.rollerShoe?.mode &&
          (function (e, t) {
            const n = e.rollerShoe,
              r = e.b;
            if (!n || "armed" !== n.mode) return !1;
            e.rollerUsed = !0;
            const [a, o, i] = t,
              s = Math.hypot(r.x - a, r.y - o) || 1,
              l = (r.x - a) / s,
              d = (r.y - o) / s,
              c = Math.cos(r.a),
              u = Math.sin(r.a),
              h = -(l * c + d * u),
              p = Math.sign(l * u - d * c),
              g = i + f + 1.2;
            if (
              !e.map.rocks.includes(t) ||
              ("needle" === e.map.id && Q.some((n) => e.map.rocks[n.index] === t)) ||
              Math.abs(s - g) > 5 ||
              i < 19 ||
              r.speed < 34 ||
              h < 0.1 ||
              h > 0.6 ||
              p !== n.side
            )
              return U(e, "bad angle"), !1;
            const m = { x: a + l * g, y: o + d * g };
            return !Yt(e.map, m, f) || ee(e, m, f)
              ? (U(e, "no room"), !1)
              : ((n.mode = "riding"),
                Object.assign(n, {
                  x: a,
                  y: o,
                  radius: g,
                  theta: Math.atan2(d, l),
                  dir: Math.sign(-d * c + l * u),
                  speed: Math.min(78, r.speed * (1 - 0.28 * h)),
                }),
                (r.x = m.x),
                (r.y = m.y),
                (r.a = n.theta + (n.dir * Math.PI) / 2),
                (r.speed = n.speed),
                tn(e, "rollerCatch"),
                !0);
          })(e, he) &&
          (he = null),
        he)
      ) {
        (e.drogue || e.drogueRig) && Ut(e, "impact"),
          e.rollerShoe && U(e, "contact"),
          e.quantRig && G(e, "contact"),
          e.lugUp && ae(e, "ground"),
          ue && delete e.kedgeLine,
          j && (delete e.sternLeft, (o.speed = 0));
        const [t, n, r] = he,
          a = Math.hypot(o.x - t, o.y - n) || 1,
          i = (o.x - t) / a,
          s = (o.y - n) / a,
          u = Z(e, he);
        u
          ? ((o.x = k), (o.y = b))
          : ((o.x = d(t + i * (r + 11.7), 19, p - 19)),
            (o.y = d(n + s * (r + 11.7), 19, m - 19)),
            fn(l, o, 10) && ((o.x = k), (o.y = b))),
          (o.speed = Math.min(o.speed, 24)),
          P && Y(e, "contact"),
          u
            ? (e.sluiceScrape?.id !== u.id || c(e.sluiceScrape, o) > 11) &&
              ((e.sluiceScrape = { id: u.id, x: o.x, y: o.y }), gn(e, "sluice"))
            : gn(e, "rock"),
          e.skimNet && Ot(e, "hull"),
          e.sweepRun && We(e, "bank");
      } else if (!e.hipSide && !e.pushFork) {
        const t = (function (e, t, n, r, a = !1) {
          const o = e.b,
            i = o.x - t,
            s = o.y - n,
            l = a ? 6 : 32;
          if (!(r <= 0 || Math.hypot(i, s) < l * r))
            for (const a of e.cargo) {
              if (!a.impactReady || a.cradled) continue;
              const d = a.x - t,
                u = a.y - n,
                h = Math.hypot(d, u),
                p = f + 0.85 * a.r;
              if (!(h < p || c(o, a) > p || i * d + s * u < l * r * h))
                return (o.x = t), (o.y = n), (o.speed = Math.min(o.speed, 19)), gn(e, "tow"), !0;
            }
        })(e, k, b, n, ue || j || oe || de || ce || P || B || R);
        t && (e.drogue || e.drogueRig) && Ut(e, "impact"),
          t && e.quantRig && G(e, "tow"),
          t && e.rollerShoe && U(e, "tow"),
          t && P && Y(e, "contact"),
          e.lugUp && t && ae(e, "tow"),
          ce && t && delete e.ferryWash,
          de && t && Fe(e, "tow"),
          oe && t && Ge(e, "tow"),
          ue && t && delete e.kedgeLine,
          j && t && (delete e.sternLeft, (o.speed = 0));
      }
      if (e.hipSide && "run" === e.phase && 1 === e.cargo.length) {
        const t = e.cargo[0],
          r = e.quarterWork;
        r && (r.elapsed = Math.min(r.seconds, r.elapsed + n));
        const a = r ? me(e, t, r.elapsed / r.seconds) : $t(o, t, e.hipSide);
        if (Qt(l, t, a, 0.8 * t.r)) {
          e.hipContact && Yt(l, a, 0.8 * t.r + 2) && !fn(l, a, 0.8 * t.r + 2) && delete e.hipContact;
          const n = t.x,
            i = t.y;
          Object.assign(t, a, { a: o.a }),
            r &&
              r.elapsed >= r.seconds - 1e-7 &&
              ((e.hipSide = -e.hipSide), delete e.quarterWork, tn(e, "quartered", { side: e.hipSide })),
            "needle" === l.id && l.salvage[t.id]?.[0] > 1050 && A(t, n, i);
        } else {
          (o.x = k), (o.y = b), (o.a = y), (o.speed = Math.min(o.speed, 15));
          const n = Math.hypot(t.x - a.x, t.y - a.y) > 0.001;
          ue && delete e.kedgeLine,
            j && (delete e.sternLeft, (o.speed = 0)),
            n && !e.hipContact && ((e.hipContact = !0), gn(e, "hip"));
        }
      }
      if ("run" !== e.phase) return e;
      e.grapnelLine &&
        (function (e, t, n, r) {
          const a = e.grapnelLine,
            o = e.floats.find((e) => e.id === a.id);
          if (
            r > 0.025 ||
            n.brake ||
            e.cargo.length ||
            e.b.speed > 7 ||
            e.kedgeLine ||
            e.benchWork ||
            !o ||
            o.cutAway ||
            !Jt(e, o)
          )
            return delete e.grapnelLine, void tn(e, "grapnelSlack");
          if (a.windup > 0) return void (a.windup -= t);
          const i = c(e.b, o),
            s = Math.min(39 * t, Math.max(0, i - (o.r + 19 + Zt(e, "hook") - 0.25)));
          i > 0 && s && ((o.x += ((e.b.x - o.x) * s) / i), (o.y += ((e.b.y - o.y) * s) / i)),
            c(e.b, o) <= o.r + 19 + Zt(e, "hook") && (delete e.grapnelLine, tn(e, "grapnelIn"));
        })(e, n, r, F);
      const pe = e.cradleWork?.id,
        ge = !!(
          e.shuntWork ||
          e.collarJob ||
          e.beamWork ||
          e.handoffWork ||
          e.crossbeam ||
          e.forkWork ||
          e.pushFork
        );
      if (
        (e.forkWork
          ? (function (e, t) {
              const n = e.forkWork,
                r = e.cargo[0];
              if (n && r && r.id === n.id && 1 === e.cargo.length) {
                if (((n.left = Math.max(0, n.left - t)), !n.stowing)) {
                  const t = 1 - n.left / n.seconds,
                    a = t * t * (3 - 2 * t),
                    o = { x: n.from.x + (n.to.x - n.from.x) * a, y: n.from.y + (n.to.y - n.from.y) * a };
                  if (!Qt(e.map, r, o, kt(r))) return delete e.forkWork, void tn(e, "forkBlocked");
                  Object.assign(r, o, { a: e.b.a });
                }
                n.left < 1e-7 &&
                  (delete e.forkWork,
                  n.stowing
                    ? (delete e.pushFork, delete e.forkContact, (r.impactReady = !1), tn(e, "forkStow"))
                    : ((e.pushFork = { id: r.id }), (r.impactReady = !1), tn(e, "forkSet", { kind: r.kind })));
              } else delete e.forkWork;
            })(e, n)
          : e.pushFork &&
            (function (e, t, n, r) {
              const a = e.cargo[0],
                o = e.b;
              if (1 !== e.cargo.length || a.id !== e.pushFork.id) return void delete e.pushFork;
              const i = mt(o, a),
                s = kt(a);
              if (!Qt(e.map, a, i, s) || !Qt(e.map, o, i, 1.5)) {
                const s = c(a, i) > 1e-5;
                return (
                  (o.x = t),
                  (o.y = n),
                  (o.a = r),
                  (o.speed = Math.min(12, o.speed)),
                  void (s && !e.forkContact && ((e.forkContact = !0), gn(e, "pushfork")))
                );
              }
              e.forkContact &&
                Yt(e.map, i, s + 2) &&
                !fn(e.map, i, s + 2) &&
                c(a, i) > 0.06 &&
                delete e.forkContact;
              const l = a.x,
                d = a.y;
              Object.assign(a, i, { a: o.a, impactReady: !1 }),
                "needle" === e.map.id && e.map.salvage[a.id]?.[0] > 1050 && A(a, l, d);
            })(e, k, b, y),
        e.liftWork &&
          (function (e, t) {
            const n = e.liftWork;
            if (!n) return;
            const r = e.cargo.find((e) => e.id === n.id);
            if (!r || !dt(r) || !Yt(e.map, r, r.r + 8) || fn(e.map, r, 0.77 * r.r + 7))
              return delete e.liftWork, void tn(e, "liftAbort");
            (n.left -= t),
              n.left <= 1e-7 &&
                (delete e.liftWork,
                (e.liftBag = { id: n.id, left: n.air, entered: !1 }),
                tn(e, "liftSet", { air: n.air }));
          })(e, n),
        e.skimNet &&
          (function (e, t) {
            const n = e.skimNet;
            if (!n) return;
            const r = e.b,
              a = Rt(r, n.side),
              o = Bt(r);
            if (!Qt(e.map, n.point, a, 0.86 * n.radius) || !Yt(e.map, a, n.radius) || !Qt(e.map, o, a, 2))
              return Ot(e, "foul"), (r.speed = Math.min(r.speed, 15)), void gn(e, "skim");
            const i = n.point;
            if (((n.point = a), n.rig > 0)) return void (n.rig = Math.max(0, n.rig - t));
            if (((n.left = Math.max(0, n.left - t)), n.left <= 1e-7)) return void Ot(e, "tide");
            if (r.speed < 22 || e.cargo.length >= nn(e)) return;
            const s = (t) =>
              ("crate" === t.kind || "sack" === t.kind) &&
              !t.marked &&
              !t.timber &&
              !t.cradled &&
              !t.eddy &&
              !t.staged &&
              !t.cutAway &&
              t.cool <= 0 &&
              !e.passKinds?.includes(t.kind) &&
              !lt(e, [t]) &&
              It(e, t) &&
              Yt(e.map, t, t.r) &&
              Qt(e.map, a, t, 0.55 * t.r) &&
              !fn(e.map, t, 0.77 * t.r);
            let l = -1,
              d = 1 / 0;
            for (let t = 0; t < e.floats.length; t++) {
              const r = e.floats[t];
              if (!s(r)) continue;
              const o = x(i, a, r.x, r.y, n.radius + 0.37 * r.r);
              o <= 1 && o < d && ((l = t), (d = o));
            }
            if (l >= 0) {
              const t = e.floats.splice(l, 1)[0];
              Object.assign(t, { a: r.a, impactReady: !1, snag: 0, warned: !1 }),
                e.cargo.push(t),
                qt(e, t),
                n.count++,
                tn(e, "skimCatch", { kind: t.kind, value: t.v, count: n.count }),
                2 === n.count && Ot(e, "full");
            }
          })(e, n),
        "run" !== e.phase)
      )
        return e;
      e.mooredTow &&
        !e.mooredTow.cleared &&
        e.mooredTow.pieces.every((t) => c(t, e.b) > 68) &&
        (e.mooredTow.cleared = !0),
        e.beamWork
          ? (function (e, t) {
              const n = e.beamWork;
              if (!n) return;
              const r = e.cargo;
              if (2 !== r.length || r.some((e, t) => e.id !== n.ids[t])) return void delete e.beamWork;
              const a = n.from.x,
                o = n.from.y;
              n.elapsed = Math.min(n.seconds, n.elapsed + t);
              const i = n.elapsed / n.seconds,
                s = i * i * (3 - 2 * i),
                l = ut({
                  x: a,
                  y: o,
                  a: n.from.a + n.turn * s,
                  half: n.from.half + (n.end.half - n.from.half) * s,
                });
              if (!ht(e, r, r, l)) return delete e.beamWork, void tn(e, "beamRefused");
              for (let t = 0; t < 2; t++) {
                const n = r[t],
                  a = n.x,
                  o = n.y;
                Object.assign(n, l[t], { a: e.b.a }),
                  "needle" === e.map.id && e.map.salvage[n.id]?.[0] > 1050 && A(n, a, o);
              }
              i >= 1 - 1e-7 &&
                (n.stowing
                  ? delete e.crossbeam
                  : (e.crossbeam = {
                      ...n.end,
                      side: h(n.end.a, u(be(e).x - a, be(e).y - o)) > 0 ? 1 : -1,
                      snag: 0,
                    }),
                delete e.beamWork,
                tn(e, n.stowing ? "beamStowed" : "beamSet"));
            })(e, n)
          : e.crossbeam &&
            (function (e, t, n) {
              const r = e.crossbeam,
                a = e.cargo;
              if (!r) return;
              if (2 !== a.length) return void delete e.crossbeam;
              const o = e.b,
                i = be(e),
                s = i.x - r.x,
                l = i.y - r.y,
                c = Math.hypot(s, l),
                p = Gt(e, 0, a[0]) + 9,
                g = c > p ? ((c - p) / c) * Math.min(1, 12 * t) : 0,
                m = u(s, l) + (r.side * Math.PI) / 2,
                k = d(h(m, r.a), -2.9 * t, 2.9 * t),
                b = { ...r, x: r.x + s * g, y: r.y + l * g, a: r.a + k },
                y = ut(b);
              if (ht(e, a, a, y) && Qt(e.map, y[0], y[1], 2) && Qt(e.map, i, b, 2)) {
                Object.assign(r, b, { snag: Math.max(0, r.snag - 1.5 * t) }), r.snag < 0.02 && (r.warned = !1);
                for (let n = 0; n < 2; n++) {
                  const i = a[n],
                    s = i.x,
                    l = i.y,
                    d = y[n].x - o.x,
                    c = y[n].y - o.y;
                  Object.assign(i, y[n], {
                    a: r.a - (r.side * Math.PI) / 2,
                    snag: r.snag,
                    impactReady:
                      i.impactReady ||
                      (Math.hypot(d, c) > f + i.r + 6 && d * Math.cos(o.a) + c * Math.sin(o.a) < -5),
                  }),
                    i.snag < 0.02 && (i.warned = !1),
                    "needle" === e.map.id && e.map.salvage[i.id]?.[0] > 1050 && A(i, s, l),
                    e.skillEffects?.chafe && Kt(e, i, s, l, t);
                }
                return;
              }
              const w = r.x - o.x,
                x = r.y - o.y,
                M = +n.x || 0,
                v = +n.y || 0,
                S = Math.hypot(M, v),
                R = Zt(e, "slack"),
                B =
                  R &&
                  r.snag > 0.14 &&
                  n.brake &&
                  o.speed <= 26 &&
                  S > 0.18 &&
                  M * w + v * x >= 0.76 * S * Math.hypot(w, x);
              r.snag += t * (B ? 1 - R / 100 : 1);
              for (const e of a) (e.snag = r.snag), r.snag > 0.14 && (e.warned = !0);
              if (
                (r.snag > 0.14 && !r.warned && ((r.warned = !0), tn(e, "snag")),
                r.snag > 0.56 + Zt(e, "snub") / 100)
              ) {
                for (const t of e.cargo.splice(0))
                  (t.cool = 2.35 - Zt(e, "recovery") / 100),
                    (t.impactReady = !1),
                    delete t.warned,
                    delete t.snag,
                    delete t.eyeLeg,
                    e.floats.push(t),
                    e.dropped++;
                delete e.crossbeam, tn(e, "lost", { pairSplit: !1 });
              }
            })(e, n, r),
        e.handoffWork &&
          (function (e, t) {
            const n = e.handoffWork;
            if (n && ((n.left = Math.max(0, n.left - t)), !(n.left > 1e-7)))
              if ((delete e.handoffWork, "park" === n.mode && e.cargo.length === n.count))
                (e.mooredTow = { buoy: n.buoy, pieces: e.cargo.splice(0), cleared: !1 }),
                  (e.handoffUsed = !0),
                  tn(e, "handoffParked", { count: n.count });
              else if ("take" === n.mode && e.mooredTow?.pieces.length === n.count && !e.cargo.length) {
                const t = e.mooredTow.pieces;
                e.cargo = n.end ? t.slice().reverse() : t;
                for (const t of e.cargo) (t.impactReady = !0), (t.snag = 0), (t.warned = !1), delete t.eyeLeg;
                delete e.mooredTow, tn(e, "handoffJoined", { back: !!n.end, count: n.count });
              }
          })(e, n),
        e.shuntWork &&
          (function (e, t) {
            const n = e.shuntWork;
            if (!n) return;
            const r = e.cargo.slice(-2);
            if (r[0]?.id !== n.ids[0] || r[1]?.id !== n.ids[1]) return void delete e.shuntWork;
            n.elapsed = Math.min(n.seconds, n.elapsed + t);
            const a = n.elapsed / n.seconds,
              o = tt(n, a * a * (3 - 2 * a), n.sign);
            for (const [t, n] of r.entries()) {
              const r = n.x,
                a = n.y;
              Object.assign(n, o[t]), "needle" === e.map.id && e.map.salvage[n.id]?.[0] > 1050 && A(n, r, a);
            }
            a >= 1 - 1e-7 &&
              (e.cargo.splice(-2, 2, r[1], r[0]),
              delete e.shuntWork,
              tn(e, "shuntDone", { kind: r[0].kind, amount: r[0].v }));
          })(e, n);
      const ke = !!e.tongsWork,
        ye = le(e)
          ? (function (e, t) {
              if (
                e.handWork &&
                ((e.handWork.left = Math.max(0, e.handWork.left - t)), e.handWork.left <= 1e-7)
              ) {
                const { id: t } = e.handWork;
                return delete e.handWork, t;
              }
              const n = e.tongsWork;
              if (n) {
                const r = e.cargo.find((e) => e.id === n.id);
                if (!r || r.warned || (r.snag || 0) >= 0.02)
                  return delete e.tongsWork, void tn(e, "tongsCancel");
                (n.left = Math.max(0, n.left - t)),
                  n.left <= 1e-7 &&
                    ((r.r -= n.inset),
                    (r.v -= n.fee),
                    (r.frameCeiling = e.map.salvage[r.id][2] - n.fee),
                    delete e.tongsWork,
                    tn(e, "tongsDone", { fee: n.fee, inset: n.inset }));
              }
              const r = e.cradleWork;
              if (r) {
                const n = e.cargo[0];
                if (n?.id !== r.id) return void delete e.cradleWork;
                r.elapsed = Math.min(r.seconds, r.elapsed + t);
                const a = r.elapsed / r.seconds,
                  o = a * a * (3 - 2 * a);
                (n.x = r.x + (e.b.x - r.x) * o),
                  (n.y = r.y + (e.b.y - r.y) * o),
                  a >= 1 - 1e-7 &&
                    ((n.cradled = !0),
                    (n.impactReady = !1),
                    (n.snag = 0),
                    (n.warned = !1),
                    delete n.eyeLeg,
                    delete e.cradleWork,
                    tn(e, "cradled", { kind: n.kind }));
              }
              const a = e.drumWork;
              a &&
                ((a.left = Math.max(0, a.left - t)),
                a.left <= 1e-7 &&
                  (delete e.drumWork,
                  a.out ? (e.longLead = a.reach) : delete e.longLead,
                  tn(e, "drumDone", { reach: e.longLead || 0 })));
            })(e, n)
          : void 0;
      let xe = !1;
      e.chafeNear && delete e.chafeNear;
      let Me = { x: o.x - 15 * Math.cos(o.a), y: o.y - 15 * Math.sin(o.a) },
        ve = 0;
      for (let t = 0; !ge && !e.hipSide && t < e.cargo.length; t++) {
        const a = e.cargo[t],
          i = a.x,
          s = a.y;
        if (a.cradled) {
          (a.x = o.x), (a.y = o.y), (a.a = o.a);
          continue;
        }
        if (a.id === pe) continue;
        if (N && 1 === e.cargo.length) continue;
        let g = null;
        if (0 === t && e.snatchBlock) {
          const t = e.snatchBlock,
            n = t.length - c(Me, t);
          a.id !== t.id || !Qt(l, Me, t, 2) || n < -24
            ? we(e, "released")
            : c(a, t) <= 8
              ? we(e, "through")
              : ((Me = t), (g = Math.max(0, n)));
        }
        let k = Me.x - a.x,
          b = Me.y - a.y,
          y = Math.hypot(k, b);
        const w = Gt(e, ve++, a);
        if (0 === t && null === g && e.blockHaul?.id === a.id) {
          const t = e.blockHaul;
          (t.length = Math.max(w, Math.min(t.length, y) - 32 * n)),
            (g = t.length),
            t.length <= w + 1e-7 && delete e.blockHaul;
        }
        const M = g ?? (a.owTakeUp ? OW_TAKE_UP(e, a, Me, y, w) : w);
        if (y > M && y > 0) {
          const t = ((y - M) / y) * Math.min(1, 13 * n),
            r = e.drogue ? zt(e, a, Me, y, M, n, t) : t;
          (a.x += k * r), (a.y += b * r);
        }
        e.sweepRun && e.sweepRun.id === a.id && Oe(e, a, Me, n), (a.a = h(u(k, b), 0));
        const v = e.sweepRun && e.sweepRun.id === a.id && !Qt(l, { x: i, y: s }, a, 0.77 * a.r),
          S = e.liftBag?.id === a.id ? 7 : 0,
          R =
            (S && l.rocks.find(([e, t, n]) => x({ x: i, y: s }, a, e, t, n + 0.77 * a.r + S) <= 1)) ||
            ee(e, a, 0.77 * a.r + S) ||
            v;
        if (R) {
          const l = Zt(e, "slack"),
            c = a.x - o.x,
            h = a.y - o.y,
            f =
              l &&
              a.snag > 0.14 &&
              r.brake &&
              o.speed <= 26 &&
              F > 0.18 &&
              I * c + q * h >= 0.76 * Math.hypot(I, q) * Math.hypot(c, h);
          if (
            ((a.snag = (a.snag || 0) + n * (f ? 1 - l / 100 : 1)),
            a.snag > 0.14 && !a.warned && ((a.warned = !0), tn(e, "snag")),
            a.warned && e.stropArmed === a.id && se(e, a, R, i, s))
          ) {
            Me = a;
            continue;
          }
          if (a.snag > 0.56 + Zt(e, "snub") / 100) {
            const n = on(e).pairBonus > 0;
            for (const n of e.cargo.splice(t)) {
              (n.cool = 2.35 - Zt(e, "recovery") / 100),
                (n.x = d(n.x, 24, p - 24)),
                (n.y = d(n.y, 24, m - 24)),
                delete n.snag,
                delete n.warned;
              const t = ee(e, n, n.r),
                r = Z(e, t);
              if (r && Math.abs((n === a ? s : n.y) - r.y) < r.half) {
                const e = (n === a ? i : n.x) < r.x ? -1 : 1,
                  t = n.r + 4,
                  o = r.half - n.r - 1;
                (n.x = r.x + e * Math.max(t, Math.abs((n === a ? i : n.x) - r.x))),
                  (n.y = d(n === a ? s : n.y, r.y - o, r.y + o));
              } else if (t) {
                const e = u(n.x - t[0], n.y - t[1]);
                (n.x = d(t[0] + Math.cos(e) * (t[2] + n.r + 7), 20, p - 20)),
                  (n.y = d(t[1] + Math.sin(e) * (t[2] + n.r + 7), 20, m - 20));
              }
              e.floats.push(n), e.dropped++;
            }
            tn(e, "lost", { pairSplit: n && !on(e).pairBonus });
            break;
          }
          (a.x = i), (a.y = s);
        } else (a.snag = Math.max(0, (a.snag || 0) - 1.5 * n)), a.snag < 0.02 && (a.warned = !1);
        const B = a.x - o.x,
          W = a.y - o.y,
          O = Math.hypot(B, W);
        O > f + a.r + 6 && B * Math.cos(o.a) + W * Math.sin(o.a) < -0.2 * O && (a.impactReady = !0),
          "needle" === l.id && l.salvage[a.id]?.[0] > 1050 && A(a, i, s),
          e.skillEffects?.chafe && Kt(e, a, i, s, n),
          (Me = a);
      }
      e.highlineLift &&
        (function (e, t) {
          const n = e.highlineLift;
          if (!n) return;
          n.elapsed = Math.min(n.seconds, n.elapsed + t);
          const r = n.elapsed / n.seconds,
            a = Tt[n.idx],
            o = Tt[1 - n.idx],
            i = n.c,
            s = (e) => e * e * (3 - 2 * e),
            l = s(d(r / 0.15, 0, 1)),
            u = s(d((r - 0.15) / 0.72, 0, 1));
          if (
            ((i.x = n.from.x + (a.x - n.from.x) * l + (o.x - a.x) * u),
            (i.y = n.from.y + (a.y - n.from.y) * l + (o.y - a.y) * u),
            (n.height = 18 * Math.sin(Math.PI * r) ** 0.45),
            1 === r)
          ) {
            if (
              [e.b, ...e.cargo, ...e.floats, ...(e.mooredTow?.pieces || [])].some(
                (e) => c(e, o) < i.r + (e.r || f) + 2,
              )
            )
              return void (n.height = 8);
            delete e.highlineLift,
              Object.assign(i, {
                x: o.x,
                y: o.y,
                a: -Math.PI / 2,
                cool: 0.75,
                impactReady: !1,
                snag: 0,
                warned: !1,
              }),
              (e.highlineArrival = { idx: 1 - n.idx, id: i.id }),
              e.floats.push(i),
              tn(e, "highlineLanded", { kind: i.kind, to: o.name });
          }
        })(e, n);
      for (let t = e.floats.length - 1; t >= 0; t--) {
        const r = e.floats[t];
        if ((r.eddy && Ft(e, r, n), (r.cool = Math.max(0, r.cool - n)), r.cutAway)) {
          if (!(c(o, r) > 73)) continue;
          delete r.cutAway;
        }
        if (r.staged && !r.clearedBuoy) {
          if (!(c(o, r) > 65)) continue;
          r.clearedBuoy = !0;
        }
        if (e.passKinds?.includes(r.kind)) continue;
        if (
          T ||
          L ||
          O ||
          S ||
          R ||
          P ||
          C ||
          M ||
          v ||
          N ||
          e.stropOn ||
          void 0 !== e.stropArmed ||
          ge ||
          ke ||
          e.sweepRun ||
          e.turnRun ||
          de ||
          (e.handHooks && r.id !== ye) ||
          (void 0 !== ye && (r.id !== ye || !Ze(e, r)))
        )
          continue;
        if (
          r.cool > 0 ||
          e.hipSide ||
          void 0 !== pe ||
          e.cargo.length >= nn(e) ||
          c(o, r) > r.r + 19 + Zt(e, "hook")
        )
          continue;
        if ((e.boomBrake?.id === r.id && c(o, Lt[e.boomBrake.idx]) <= 36) || !It(e, r)) continue;
        void 0 !== ye && (xe = !0), r.staged && (delete r.staged, delete r.clearedBuoy, tn(e, "buoyRecovered"));
        const a = void 0 !== r.brakeDelay;
        e.floats.splice(t, 1),
          r.eddy && (e.boomBrake?.id === r.id && Ct(e, "hook"), delete r.eddy, a && delete r.brakeDelay);
        const i = qt(e, r),
          s = pn(e),
          d = Math.hypot(s.x - r.x, s.y - r.y);
        let owFront = !a && !i && d > 57 && OW_HOOK(e, r, s, o);
        delete r.owTakeUp;
        if (!a && !i) OW_SAFE_PICKUP(e, r, s, d);
        "needle" === l.id && (r.eyeLeg = 0),
          (r.a = o.a),
          (r.snag = 0),
          (r.warned = !1),
          (r.impactReady = !1),
          owFront ? e.cargo.unshift(r) : e.cargo.push(r),
          tn(e, "hook", { amount: r.v, kind: r.kind, ...(r.timber ? { timber: !0 } : {}) });
      }
      return (
        void 0 === ye || xe || tn(e, "handMiss"),
        void 0 !== e.stropArmed && e.cargo[0]?.id !== e.stropArmed && ie(e, "lost"),
        e.snatchBlock && e.cargo[0]?.id !== e.snatchBlock.id && we(e, "released"),
        e.blockHaul && (e.hipSide || e.cargo[0]?.id !== e.blockHaul.id) && delete e.blockHaul,
        e.skillEffects?.chafe &&
          (e.chafeNear
            ? e.chafeMarked !== e.chafeNear.id &&
              e.t >= (e.chafeQuiet || 0) &&
              (tn(e, "chafe", { id: e.chafeNear.id }),
              (e.chafeMarked = e.chafeNear.id),
              (e.chafeQuiet = e.t + 2))
            : void 0 !== e.chafeMarked && delete e.chafeMarked),
        e.sweepRun && (e.cargo.at(-1)?.id !== e.sweepRun.id || e.cargo.some((e) => e.warned)) && We(e, "tow"),
        (e.soundingRun || e.soundingReceipt) &&
          (function (e, t) {
            const n = e.soundingRun,
              r = n || e.soundingReceipt;
            if (!r) return;
            if (!e.cargo.some((e) => e.id === r.id)) return void He(e, "freight");
            if (!n) return;
            const a = Le[e.map.id],
              o = a[n.n],
              i = a[n.n + 1],
              s = i[0] - o[0],
              l = i[1] - o[1],
              c = d(((e.b.x - o[0]) * s + (e.b.y - o[1]) * l) / (s * s + l * l), 0, 1);
            Math.hypot(e.b.x - o[0] - c * s, e.b.y - o[1] - c * l) > 32.01
              ? He(e, "lane")
              : Pe(e.b, i) > 20 || e.b.speed > 7
                ? (n.hold = 0)
                : ((n.hold += t),
                  n.hold < 0.649999 ||
                    ((n.hold = 0),
                    n.n++,
                    n.n >= Zt(e, "soundlead") ? Ce(e) : tn(e, "leadReading", { n: n.n, fee: Te(n.n) })));
          })(e, n),
        e.packetOrder
          ? (function (e, t) {
              const n = e.packetWatch,
                r = e.packetOrder;
              if (!n || !r) return;
              if (e.hull !== r.hull || !e.cargo.length || e.cargo.some((e) => e.cradled))
                return void _e(e, "broken");
              const a = Ye(e);
              if (!a || c(e.b, a) > 180) return void _e(e, "far");
              const o = e.b.x - a.x,
                i = e.b.y - a.y,
                s = Math.cos(a.a),
                l = Math.sin(a.a);
              if (((o * s + i * l) / 28) ** 2 + ((-o * l + i * s) / 16) ** 2 < 1)
                return (n.standDownUntil = e.t + a.nextStraight), void _e(e, "fenders");
              Qe(e, a)
                ? (r.hold = 0)
                : ((r.hold += t),
                  r.hold + 1e-7 < Zt(e, "pilotladder") ||
                    ((n.aboard = !0), (n.hull = e.hull), delete e.packetOrder, tn(e, "pilotAboard")));
            })(e, n)
          : !e.packetWatch ||
            e.packetWatch.done ||
            e.packetWatch.aboard ||
            (function (e) {
              const t = e.packetWatch;
              e.b.speed > 10 && Je(e)?.ready
                ? (t.ringUntil = e.t + 0.9)
                : t.ringUntil > e.t || delete t.ringUntil;
            })(e),
        e.benchWork &&
          (function (e, t, n, r) {
            if (!e.benchWork) return;
            if (r > 0.025 || n.brake || e.b.speed > 7) return delete e.benchWork, void tn(e, "benchCancel");
            if (((e.benchWork.left = Math.max(0, e.benchWork.left - t)), e.benchWork.left > 1e-7)) return;
            const a = e.benchWork.donor;
            delete e.benchWork;
            const o = fe(e);
            if (o?.ready && o.donor === a) {
              for (const t of e.cargo) {
                const e = o.repairs.find((e) => e.id === t.id);
                e && (t.v += e.amt);
              }
              (e.cargo = e.cargo.filter((e) => e.id !== a)),
                tn(e, "benchDone", { restored: o.restored, net: o.net });
            } else tn(e, "benchCancel");
          })(e, n, r, F),
        l.sling && w(e, n, r),
        e.skillEffects?.patch &&
          (function (e, t, n, r) {
            const a = bn(e),
              o = e.patchHold || 0;
            a && n.brake && r <= 0.025 && e.b.speed <= 4 && e.map.round - e.t + t > a - o + 1e-6
              ? o + t + 1e-8 >= a
                ? ((e.hull = 2), (e.patchUsed = !0), delete e.patchHold, tn(e, "patch"))
                : t > 0 && (e.patchHold = o + t)
              : o && delete e.patchHold;
          })(e, n, r, F),
        e.skillEffects?.leads &&
          (function (e) {
            const t = Zt(e, "leads");
            if (!t || !e.map.expedition) return;
            const n = c(e.b, e.map.docks[0]),
              r = e.leadAnchor || e.map.spawn;
            if (n < (e.leadReach || 0) + 16 || c(r, e.b) < 100) return;
            const a = { x: e.b.x, y: e.b.y, n: (e.leadNumber || 0) + 1 };
            (e.leadNumber = a.n),
              (e.leadAnchor = a),
              (e.leadReach = n),
              (e.outboundPins ||= []).push(a),
              e.outboundPins.length > t && e.outboundPins.shift();
          })(e),
        e.skillEffects?.almanac &&
          (function (e) {
            if (e.map.eddies) {
              if (e.b.speed <= 8 && (!e.boomFix || e.t - e.boomFix.at >= 0.24)) {
                const t = Vt(e);
                if (t.length) {
                  const n = [];
                  for (const r of t)
                    for (let t = 2; t <= r.horizon; t += 2) {
                      const a = r.arc[3 * t];
                      n.push({ id: r.id, x: a.x, y: a.y, due: e.t + t, horizon: t });
                    }
                  (e.boomFix = { at: e.t, marks: n }), e.fixLearned || ((e.fixLearned = !0), tn(e, "boomFix"));
                }
              }
              e.boomFix &&
                !e.boomFix.marks.some((t) => t.due > e.t && e.floats.some((e) => e.eddy && e.id === t.id)) &&
                delete e.boomFix;
            }
          })(e),
        e.liftBag &&
          (function (e, t) {
            const n = e.liftBag;
            if (!n) return;
            if (!e.cargo.some((e) => e.id === n.id)) return St(e, "loose");
            const r = kn(e);
            if (!r?.high && r?.inPan) {
              if (((n.entered = !0), (n.left = Math.max(0, n.left - t)), !n.left)) St(e, "spent");
            } else n.entered && !r?.inPan && St(e, "clear");
          })(e, n),
        Zt(e, "cutcleat") && !e.cutUsed && wt(e, !0),
        r.bank && hn(e, "bank"),
        e
      );
    },
    canBank: un,
    bankBerth: cn,
    dockCall: function (e) {
      const t = targetDock(e);
      if (e.map.sling && "over" !== e.phase && !e.cargo.length && !e.tickets.length)
        return { label: "Bank tow", detail: S(e).detail, ready: !1, target: t };
      if ("run" !== e.phase || (!e.cargo.length && !e.tickets?.length))
        return {
          label: "Bank tow",
          detail: e.map.expedition
            ? "Collect salvage. Only " + e.map.docks[0].name + " pays for it."
            : "gale" === e.map.id
              ? "Collect salvage, then bring the tug to West Dock."
              : "Collect salvage, then bank at " + e.map.docks.map((dock) => dock.name).join(" or ") + ".",
          ready: !1,
          target: t,
        };
      const n = ln(e),
        r = n && dn(e);
      if (r)
        return {
          label: "Banking on hold",
          detail: "At " + n.name + ". " + r,
          target: n,
          ready: !1,
          blocked: !0,
        };
      const {
          total: a,
          fuelBonus: o,
          manifestBonus: i,
          berthBonus: s,
          backhaulBonus: l,
          warrantBonus: d,
          soundingBonus: u,
          pilotFare: h,
        } = bankQuote(e, t),
        p = an(e),
        f = i ? " Mixed Manifest +$" + i + "." : p ? " Mixed Manifest: " + p.count + "/5 cargo types." : "";
      if (un(e) && e.map.expedition)
        return {
          label: "Unload $" + a,
          detail:
            "Unload $" +
            a +
            " at " +
            t.name +
            ". The clock keeps running." +
            (s ? " Soft berth +$" + s + "." : "") +
            (l ? " Backhaul +$" + l + "." : "") +
            (d ? " Warrant +$" + d + "." : "") +
            (h ? " Pilot fare +$" + h + "." : "") +
            (u ? " Survey slip +$" + u + "." : "") +
            f,
          ready: !0,
          target: t,
        };
      if (un(e))
        return {
          label: "Bank $" + a,
          detail: o
            ? "At Ferry Slip. Bank $" + a + " including $" + o + " for fuel."
            : "At " + t.name + ". Cash out $" + a + " now or sail for more.",
          ready: !0,
          target: t,
        };
      const g = (Math.round(Math.atan2(t.y - e.b.y, t.x - e.b.x) / (Math.PI / 4)) + 8) % 8,
        m = ["east", "southeast", "south", "southwest", "west", "northwest", "north", "northeast"][g];
      return {
        label: ("gale" === e.map.id ? "Dock" : t.name) + " " + ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"][g],
        detail: t.name + " is " + m + ". Enter its dashed circle to bank $" + a + "." + f,
        ready: !1,
        target: t,
      };
    },
    payout: on,
    bankQuote,
    finish: hn,
  }),
    "object" == typeof module && (module.exports = e.Towline);
})("object" == typeof window ? window : globalThis);
