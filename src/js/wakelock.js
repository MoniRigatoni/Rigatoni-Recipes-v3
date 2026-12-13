/* "Bildschirm anlassen": keeps the screen from going dark while you cook (Screen Wake Lock API).
   - Off by default and not remembered: it only lasts for this visit.
   - The switch stays hidden in browsers that do not support the feature, and on computers with a mouse.
   - The browser drops the lock when you switch to another tab or app, so we ask again when you come back. */
(function () {
  "use strict";
  if (typeof document === "undefined") return;

  const toggle = document.querySelector("[data-wakelock]");
  if (!toggle || !("wakeLock" in navigator)) return; // unsupported: switch stays hidden
  // Only for tablets and phones (touch screen as the main way to point), not for PCs with a mouse.
  if (!window.matchMedia || !window.matchMedia("(pointer: coarse)").matches) return;

  const note = document.querySelector("[data-wakelock-note]");
  let wanted = false;   // does the person want the screen to stay on?
  let sentinel = null;  // the "lock" the browser gives us

  function show(on) {
    toggle.setAttribute("aria-checked", String(on));
  }

  async function acquire() {
    try {
      sentinel = await navigator.wakeLock.request("screen");
      sentinel.addEventListener("release", () => { sentinel = null; });
      if (note) note.hidden = true;
      return true;
    } catch (err) {
      // For example power-saving mode or low battery: the browser says no.
      return false;
    }
  }

  async function release() {
    if (sentinel) {
      try { await sentinel.release(); } catch (err) { /* already released */ }
      sentinel = null;
    }
  }

  toggle.addEventListener("click", async () => {
    if (!wanted) {
      wanted = true;
      show(true);
      const ok = await acquire();
      if (!ok) {
        wanted = false;
        show(false);
        if (note) note.hidden = false;
      }
    } else {
      wanted = false;
      show(false);
      if (note) note.hidden = true;
      await release();
    }
  });

  // Coming back to the tab: the browser released the lock, so ask again if it is still wanted.
  document.addEventListener("visibilitychange", async () => {
    if (wanted && document.visibilityState === "visible" && !sentinel) {
      const ok = await acquire();
      if (!ok) {
        wanted = false;
        show(false);
        if (note) note.hidden = false;
      }
    }
  });

  toggle.hidden = false;
})();
