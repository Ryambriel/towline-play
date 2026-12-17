/* Towline progress is one compatible localStorage record. A lock serializes
   saves from updated tabs while the last-read bytes catch outdated writers. */
(() => {
  "use strict";
  function open({key, tutorialKey, inVoyage}) {
    let stored = null, known = false, state = "", pending = false, resetHelm = false, saving = false, again = false;
    let persistedModel, getProgress, notice, message, action, observer;
    const writer = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    let sequence = 0;
    let locks;
    try { locks = navigator.locks; } catch {}
    const style = document.createElement("style");
    style.textContent = `
#towSaveNotice:not([hidden]){display:grid;gap:.5rem;justify-items:start}
#towSaveNotice{position:fixed;z-index:100000;left:50%;top:max(.65rem,env(safe-area-inset-top));pointer-events:none;transform:translateX(-50%);margin:0;box-sizing:border-box;width:min(33rem,calc(100% - 1.5rem));padding:.8rem 1rem;background:#102c2b;color:#fff5d9;border:1px solid #e2ac61;border-radius:.35rem;box-shadow:0 5px 24px #071715a0;font:600 .9rem/1.4 system-ui,sans-serif}
body[data-voyage="active"] > #towSaveNotice,dialog > #towSaveNotice{top:auto;bottom:max(.65rem,env(safe-area-inset-bottom))}
#towSaveNotice button{pointer-events:auto;min-height:44px;padding:.25rem .8rem;color:#182b28;background:#f2c782;border:1px solid #f8dba8;border-radius:.25rem;font:700 .875rem/1.3 system-ui,sans-serif}
#towSaveNotice button:focus-visible{outline:2px solid white;outline-offset:2px}
`;
    document.head.append(style);

    function mountNotice() {
      const host = Array.from(document.querySelectorAll("dialog[open]")).at(-1) || document.fullscreenElement || document.body;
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
            if ((pending || inVoyage()) &&
                !window.confirm("Reload the saved game? Unsaved progress in this tab will be lost.")) return;
            window.removeEventListener("beforeunload", warnBeforeUnload);
            window.location.reload();
          } else save();
        });
        notice.append(message, action);
        observer = new MutationObserver(mountNotice);
      }
      notice.hidden = false;
      notice.dataset.status = state;
      message.textContent = next === "stale"
        ? "Another tab changed your Towline save. This tab won’t overwrite it. Reload to continue from the newer save."
        : "Towline couldn’t save. Unsaved progress is only in this tab; keep it open and retry.";
      action.textContent = next === "stale" ? "Reload saved game" : "Retry save";
      mountNotice();
      observer.observe(document.body, {subtree:true, attributes:true, attributeFilter:["open"]});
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
      if (state === "stale") return false;
      try { return compareStored(); }
      catch {
        announce("failed");
        return true; // Keep playing in memory, but never overwrite an unread save.
      }
    }

    function save(reset = false) {
      resetHelm ||= reset === true;
      if (resetHelm || JSON.stringify(getProgress()) !== persistedModel) pending = true;
      protectPending();
      if (state === "stale") return;
      if (saving) { again = true; return; }
      const commit = () => {
        try {
          if (!compareStored() || state === "stale") return;
          const progress = getProgress();
          const model = JSON.stringify(progress);
          if (resetHelm || model !== persistedModel) {
            const next = JSON.stringify({...progress, _saveRevision:writer + ":" + (++sequence)});
            localStorage.setItem(key, next);
            stored = next;
            persistedModel = model;
          }
          if (resetHelm) {
            try { localStorage.removeItem(tutorialKey); } catch {}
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
          if (again) { again = false; save(); }
        };
        try { locks.request(key, commit).catch(() => announce("failed")).finally(finish); }
        catch { announce("failed"); finish(); }
      } else commit();
    }

    try {
      stored = localStorage.getItem(key);
      known = true;
    } catch { announce("failed"); }

    window.addEventListener("storage", event => {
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
      raw: stored,
      bind(getter) {
        getProgress = getter;
        persistedModel = JSON.stringify(getProgress());
      },
      canChange,
      save
    };
  }

  window.TowlineSaveGuard = Object.freeze({open});
})();
