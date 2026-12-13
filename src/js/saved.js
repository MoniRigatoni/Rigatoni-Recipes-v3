/* "Local save": remembers which recipes a person saved, on this device only (no login).
   Used by the recipe list and by recipe pages. Exposes window.RigatoniSaved. */
(function () {
  "use strict";
  const KEY = "rigatoni.savedRecipes";

  // Browser storage can be blocked (private mode), so every access is wrapped in try/catch.
  function load() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(value) ? value : [];
    } catch (e) {
      return [];
    }
  }
  let saved = load(); // kept in memory too, so saving still works for this visit if storage fails

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* ignore */ }
  }
  function has(id) { return saved.includes(id); }
  function toggle(id) {
    saved = has(id) ? saved.filter((x) => x !== id) : [...saved, id];
    persist();
    refreshButtons();
    document.dispatchEvent(new CustomEvent("saved-changed"));
    return has(id);
  }

  function refreshButtons() {
    document.querySelectorAll("[data-save]").forEach((btn) => {
      const on = has(btn.dataset.save);
      btn.setAttribute("aria-pressed", String(on));
      const label = btn.querySelector(".save-label");
      if (label) label.textContent = on ? "Gespeichert" : "Speichern";
    });
  }

  window.RigatoniSaved = { has, toggle, count: () => saved.length };

  if (typeof document === "undefined") return;
  document.querySelectorAll("[data-save]").forEach((btn) => {
    btn.hidden = false; // buttons only appear when JavaScript works
    btn.addEventListener("click", () => toggle(btn.dataset.save));
  });
  refreshButtons();
})();
