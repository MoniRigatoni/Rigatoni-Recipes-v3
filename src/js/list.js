/* Recipe list: switch between all/saved recipes and filter by difficulty and time. */
(function () {
  "use strict";
  const controls = document.querySelector("[data-list-controls]");
  const list = document.querySelector("[data-card-list]");
  if (!controls || !list || !window.RigatoniSaved) return;

  const cards = Array.from(list.querySelectorAll(".card"));
  const viewButtons = controls.querySelectorAll("[data-view]");
  const difficultySelect = controls.querySelector("[data-filter-difficulty]");
  const timeSelect = controls.querySelector("[data-filter-time]");
  const countEl = controls.querySelector("[data-saved-count]");
  const status = document.querySelector("[data-list-status]");

  let view = "all";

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
        (!difficultySelect.value || card.dataset.difficulty === difficultySelect.value) &&
        matchesTime(card.dataset.time, timeSelect.value);
      card.hidden = !show;
      if (show) visible++;
    });

    countEl.textContent = RigatoniSaved.count() ? "(" + RigatoniSaved.count() + ")" : "";
    if (visible > 0) {
      status.textContent = visible === 1 ? "1 Rezept" : visible + " Rezepte";
    } else if (view === "saved" && !difficultySelect.value && !timeSelect.value) {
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
  difficultySelect.addEventListener("change", apply);
  timeSelect.addEventListener("change", apply);
  document.addEventListener("saved-changed", apply);

  controls.hidden = false; // controls only appear when JavaScript works
  apply();
})();
