/* Recipe list: switch between all/saved recipes and filter by difficulty and time. Category sections without a visible card are hidden. */
(function () {
  "use strict";
  const controls = document.querySelector("[data-list-controls]");
  const list = document.querySelector("[data-card-list]");
  if (!controls || !list || !window.RigatoniSaved) return;

  const cards = Array.from(list.querySelectorAll(".card"));
  const sections = Array.from(list.querySelectorAll("[data-category]"));
  const viewButtons = controls.querySelectorAll("[data-view]");
  const difficultyButtons = controls.querySelectorAll("[data-difficulty-filter]");
  const timeSelect = controls.querySelector("[data-filter-time]"); // time filter is switched off for now (no <select> in the page)
  const countEl = controls.querySelector("[data-saved-count]");
  const status = document.querySelector("[data-list-status]");

  let view = "all";
  let difficulty = "";

  function matchesTime(cardTime, filter) {
    if (!filter) return true;
    if (cardTime === "") return false;          // recipe has no time yet: hidden while filtering
    const minutes = Number(cardTime);
    if (filter === "over60") return minutes > 60;
    return minutes <= Number(filter);
  }

  function apply() {
    let visible = 0;
    cards.forEach((card) => {
      const show =
        (view === "all" || RigatoniSaved.has(card.dataset.id)) &&
        (!difficulty || card.dataset.difficulty === difficulty) &&
        matchesTime(card.dataset.time, timeSelect ? timeSelect.value : "");
      card.hidden = !show;
      if (show) visible++;
    });

    sections.forEach((sec) => {
      sec.hidden = !sec.querySelector(".card:not([hidden])");
    });

    countEl.textContent = RigatoniSaved.count() ? "(" + RigatoniSaved.count() + ")" : "";
    if (visible > 0) {
      status.textContent = ""; // no recipe counter, only messages when nothing is shown
    } else if (view === "saved" && !difficulty && !(timeSelect && timeSelect.value)) {
      status.textContent = "Noch nichts gespeichert. Tippe bei einem Rezept auf das Lesezeichen.";
    } else {
      status.textContent = "Kein Rezept passt zu diesen Filtern.";
    }
  }

  viewButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      view = btn.dataset.view;
      viewButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      apply();
    })
  );
  difficultyButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      difficulty = btn.dataset.difficultyFilter;
      difficultyButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      apply();
    })
  );
  if (timeSelect) timeSelect.addEventListener("change", apply);
  document.addEventListener("saved-changed", apply);

  controls.hidden = false; // controls only appear when JavaScript works
  apply();
})();
