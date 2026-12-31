/* Towline progress is one compatible localStorage record. A lock serializes
   saves from updated tabs while the last-read bytes catch outdated writers. */
(() => {
  "use strict";
  // Validation precedes normalization. An unreadable record must never become
  // the default model that a harmless preference change would write back.
  function inspect(raw) {
    if (raw === null) return "absent";
    let p;
    try {
      p = JSON.parse(raw);
    } catch {
      return "malformed";
    }
    const obj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
    if (!obj(p)) return "invalid";
    const engine = window.Towline;
    const versions = [
      "version",
      "saveVersion",
      "schemaVersion",
      "_version",
      "_saveVersion",
      "_schemaVersion",
      "schema",
      "_schema",
      "formatVersion",
    ];
    for (const k of versions) if (Object.hasOwn(p, k) && p[k] !== 1 && p[k] !== "1") return "unsupported";
    const uint = (x) => Number.isSafeInteger(x) && x >= 0;
    const money = (x) => uint(x) || (typeof x === "string" && /^\d+$/.test(x) && uint(Number(x)));
    const membership = (items) => (x) => typeof x === "string" && items.includes(x);
    const list = (items) => (x) =>
      Array.isArray(x) && x.every(membership(items)) && new Set(x).size === x.length;
    const table = (items, check) => (x) =>
      obj(x) && Object.entries(x).every(([id, n]) => items.includes(id) && check(n, id));
    const rows = engine.skillBoard({}),
      ranks = Object.fromEntries(rows.map((x) => [x.id, x.maxRank]));
    const marks = Object.fromEntries(engine.MARKS.map((x) => [x.id, x.goal]));
    const maps = Object.keys(engine.MAPS),
      slings = maps.filter((id) => engine.MAPS[id].sling);
    const fields = {
      best: money,
      reachBest: money,
      purse: money,
      railBest: (x) => money(x) && Number(x) <= 600,
      port: membership(maps),
      sound: (x) => typeof x === "boolean",
      equipped: membership(Object.keys(engine.KIT)),
      owned: list(Object.keys(engine.KIT).filter((k) => k !== "stock")),
      contracts: list(["bells", "motors"]),
      slingStamps: list(slings),
      slingBest: table(slings, money),
      surveyBest: table(
        maps.filter((id) => engine.MAPS[id].expedition),
        money,
      ),
      harbourBest: table(
        maps.filter(
          (id) => !engine.MAPS[id].expedition && !engine.MAPS[id].sling && !["cutwater", "gale"].includes(id),
        ),
        money,
      ),
      skillPath: membership(engine.PATHS),
      skills: table(Object.keys(ranks), (v, k) => uint(v) && v <= ranks[k]),
      fittedSkill: membership(["none", ...Object.keys(ranks)]),
      marks: table(Object.keys(marks), (v, k) => uint(v) && v <= marks[k]),
    };
    let recognized = false;
    for (const [k, v] of Object.entries(p)) {
      if (versions.includes(k)) continue;
      if (k === "_saveRevision" && typeof v === "string") continue;
      if (!Object.hasOwn(fields, k)) return "unknown";
      if (!fields[k](v)) return "invalid";
      recognized = true;
    }
    if (!recognized) return "unknown";
    // Refuse partial records whose positive balances or unlocks would be
    // lost to the engine's legacy dependency checks on the next write.
    const model = engine.loadProgress(raw);
    for (const id of ["best", "reachBest", "railBest", "purse"])
      if (Number(p[id]) > model[id]) return "invalid";
    for (const k of ["slingBest", "surveyBest", "harbourBest", "skills", "marks"])
      for (const [id, v] of Object.entries(p[k] || {})) if (Number(v) > (model[k]?.[id] || 0)) return "invalid";
    if (p.slingStamps?.some((id) => !model.slingStamps?.includes(id))) return "invalid";
    return "valid";
  }
  function open({ key, tutorialKey, inVoyage }) {
    let stored = null,
      known = false,
      state = "",
      pending = false,
      resetHelm = false,
      saving = false,
      again = false;
    let persistedModel, getProgress, notice, message, action, observer;
    const writer = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    let sequence = 0;
    let locks;
    try {
      locks = navigator.locks;
    } catch {}
    const style = document.createElement("style");
    style.textContent = `
#towRecovery{color:#fff5d9;background:#102c2b;max-height:88dvh;width:min(28rem,92vw);padding:1.35rem;border:1px solid #e2ac61;overflow:auto}
#towRecovery::backdrop{background:#071715e8}
#towRecovery button{width:100%;min-height:44px;padding:.6rem;margin:.3rem 0;color:#102c2b;background:#f2c782}
#towRecovery #resetProtected{color:#ffc8ad;background:#502b27}
#towRecovery h2,#towRecovery p{color:inherit}
#towSaveNotice:not([hidden]){display:grid;gap:.5rem;justify-items:start}
#towSaveNotice{position:fixed;z-index:100000;left:50%;top:max(.65rem,env(safe-area-inset-top));pointer-events:none;transform:translateX(-50%);margin:0;box-sizing:border-box;width:min(33rem,calc(100% - 1.5rem));padding:.8rem 1rem;background:#102c2b;color:#fff5d9;border:1px solid #e2ac61;border-radius:.35rem;box-shadow:0 5px 24px #071715a0;font:600 .9rem/1.4 system-ui,sans-serif}
body[data-voyage="active"] > #towSaveNotice,dialog > #towSaveNotice{top:auto;bottom:max(.65rem,env(safe-area-inset-bottom))}
#towSaveNotice button{pointer-events:auto;min-height:44px;padding:.25rem .8rem;color:#182b28;background:#f2c782;border:1px solid #f8dba8;border-radius:.25rem;font:700 .875rem/1.3 system-ui,sans-serif}
#towSaveNotice button:focus-visible{outline:2px solid white;outline-offset:2px}
`;
    document.head.append(style);

    function mountNotice() {
      const host =
        Array.from(document.querySelectorAll("dialog[open]")).at(-1) ||
        document.fullscreenElement ||
        document.body;
      if (notice.parentNode !== host) host.append(notice);
    }

    function warnBeforeUnload(event) {
      event.preventDefault();
      event.returnValue = "";
    }

    function protectPending() {
      if (pending) window.addEventListener("beforeunload", warnBeforeUnload);
      else window.removeEventListener("beforeunload", warnBeforeUnload);
    }

    function announce(next) {
      if (state === "stale" && next !== "stale") return;
      if (next === state) return;
      state = next;
      if (!next) {
        if (notice) notice.hidden = true;
        observer?.disconnect();
        return;
      }
      if (!notice) {
        notice = document.createElement("aside");
        notice.id = "towSaveNotice";
        message = document.createElement("span");
        message.setAttribute("role", "alert");
        action = document.createElement("button");
        action.type = "button";
        action.addEventListener("click", () => {
          if (state === "stale") {
            if (
              (pending || inVoyage()) &&
              !window.confirm("Reload the saved game? Unsaved progress in this tab will be lost.")
            )
              return;
            window.removeEventListener("beforeunload", warnBeforeUnload);
            window.location.reload();
          } else save();
        });
        notice.append(message, action);
        observer = new MutationObserver(mountNotice);
      }
      notice.hidden = false;
      notice.dataset.status = state;
      message.textContent =
        next === "stale"
          ? "Another tab changed your Towline save. This tab won’t overwrite it. Reload to continue from the newer save."
          : "Towline couldn’t save. Unsaved progress is only in this tab; keep it open and retry.";
      action.textContent = next === "stale" ? "Reload saved game" : "Retry save";
      mountNotice();
      observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    }

    function compareStored() {
      const current = localStorage.getItem(key);
      if (known ? stored !== current : current !== null) {
        announce("stale");
        return false;
      }
      known = true;
      return true;
    }

    function canChange() {
      if (protectedSave) return false;
      if (state === "stale") return false;
      try {
        return compareStored();
      } catch {
        announce("failed");
        return true; // Keep playing in memory, but never overwrite an unread save.
      }
    }

    function save(reset = false) {
      if (protectedSave) return;
      resetHelm ||= reset === true;
      if (resetHelm || JSON.stringify(getProgress()) !== persistedModel) pending = true;
      protectPending();
      if (state === "stale") return;
      if (saving) {
        again = true;
        return;
      }
      const commit = () => {
        try {
          if (!compareStored() || state === "stale") return;
          const progress = getProgress();
          const model = JSON.stringify(progress);
          if (resetHelm || model !== persistedModel) {
            const next = JSON.stringify({ ...progress, _saveRevision: writer + ":" + ++sequence });
            if (inspect(next) !== "valid") throw Error("Unexpected progress model");
            if (!resetHelm && stored !== null && inspect(stored) === "valid")
              localStorage.setItem(backupKey, stored);
            if (!compareStored()) return;
            localStorage.setItem(key, next);
            const firstWrite = stored === null;
            stored = next;
            // Only seed a new backup once the first primary write succeeds.
            if (firstWrite && !resetHelm)
              try {
                localStorage.setItem(backupKey, next);
              } catch {}
            persistedModel = model;
          }
          if (resetHelm) {
            localStorage.removeItem(backupKey);
            try {
              localStorage.removeItem(tutorialKey);
            } catch {}
            resetHelm = false;
          }
          pending = false;
          protectPending();
          announce("");
        } catch {
          announce("failed");
        }
      };
      if (typeof locks?.request === "function") {
        saving = true;
        // Do not fall back unlocked when a supported lock rejects.
        const finish = () => {
          saving = false;
          if (again) {
            again = false;
            save();
          }
        };
        try {
          locks
            .request(key, commit)
            .catch(() => announce("failed"))
            .finally(finish);
        } catch {
          announce("failed");
          finish();
        }
      } else commit();
    }

    const backupKey = key + "-backup";
    let protectedSave = false;
    function offerRecovery(reason, backup) {
      protectedSave = true;
      const dialog = document.createElement("dialog");
      dialog.id = "towRecovery";
      dialog.className = "settings-dialog";
      dialog.dataset.reason = reason;
      dialog.setAttribute("aria-labelledby", "towRecoveryTitle");
      const item = (tag, label, id) => {
        const el = document.createElement(tag);
        el.textContent = label;
        if (id) el.id = id;
        dialog.append(el);
        return el;
      };
      const explanations = {
        malformed: "The save is incomplete or damaged.",
        invalid: "Some saved values cannot be read safely.",
        unknown: "This save uses an unrecognized format.",
        unsupported: "This save requires a different version of Towline. Try the latest version first.",
        absent: "The main save is missing, but a backup is available.",
      };
      item("h2", "Your save is protected", "towRecoveryTitle");
      item("p", explanations[reason] + " The original will stay untouched until you choose how to proceed.");
      const status = item("p", "", "recoveryStatus");
      status.setAttribute("role", "alert");
      const reload = item("button", "Reload game", "reloadProtected");
      reload.onclick = () => location.reload();
      const buttons = [];
      if (stored !== null) {
        const download = item("button", "Download original save", "downloadOriginal");
        download.onclick = () => {
          const link = document.createElement("a");
          link.download = "towline-original.json";
          link.href = URL.createObjectURL(new Blob([stored], { type: "application/json" }));
          link.click();
          setTimeout(() => URL.revokeObjectURL(link.href), 10000);
        };
      }
      if (inspect(backup) === "valid") {
        const previous = window.Towline.loadProgress(backup);
        const restore = item("button", "Restore backup · $" + previous.purse + " in purse", "restoreBackup");
        restore.onclick = () => recover(false);
        buttons.push(restore);
      } else item("p", "No readable backup is available on this device.");
      const reset = item("button", "Erase progress and restart", "resetProtected");
      reset.onclick = () => recover(true);
      buttons.push(reset);
      async function recover(resetAll) {
        if (
          !window.confirm(
            resetAll
              ? "Erase this save and its backup? This cannot be undone."
              : "Replace this save with the displayed backup? A copy of the original will be kept on this device.",
          )
        )
          return;
        buttons.forEach((b) => (b.disabled = true));
        const commit = () => {
          if (
            localStorage.getItem(key) !== stored ||
            localStorage.getItem(backupKey) !== backup ||
            state === "stale"
          ) {
            status.textContent = "The save changed. Reload to review the latest version.";
            return;
          }
          if (resetAll) {
            // No backup resurrection on a deliberate reset.
            localStorage.removeItem(backupKey);
            localStorage.removeItem(tutorialKey);
            localStorage.removeItem("towline-first-watch-v1");
            localStorage.removeItem(key);
          } else {
            if (inspect(backup) !== "valid") throw Error("Invalid backup");
            if (stored !== null) localStorage.setItem(key + "-recovered-" + writer, stored);
            localStorage.setItem(key, backup);
          }
          location.reload();
        };
        try {
          if (typeof locks?.request === "function") await locks.request(key, commit);
          else commit();
        } catch {
          status.textContent =
            "Recovery failed. Your original save is still protected. Check storage space and try again.";
          buttons.forEach((b) => (b.disabled = false));
        }
      }
      dialog.oncancel = (event) => event.preventDefault();
      document.body.append(dialog);
      dialog.showModal();
    }

    try {
      stored = localStorage.getItem(key);
      known = true;
      const reason = inspect(stored);
      if (reason !== "valid") {
        let backup = null;
        try {
          backup = localStorage.getItem(backupKey);
        } catch {}
        if (reason !== "absent" || backup !== null) offerRecovery(reason, backup);
      }
    } catch {
      announce("failed");
    }

    window.addEventListener("storage", (event) => {
      // null covers clear(). Compare current bytes, not a queued stale event.
      if (event.key === key || event.key === null) canChange();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) canChange();
    });
    window.addEventListener("fullscreenchange", () => {
      if (state) mountNotice();
    });
    return {
      raw: protectedSave ? null : stored,
      bind(getter) {
        getProgress = getter;
        persistedModel = JSON.stringify(getProgress());
      },
      canChange,
      save,
    };
  }

  window.TowlineSaveGuard = Object.freeze({ open, inspect });
})();
