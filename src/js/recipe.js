/* Portion stepper: scales the amounts on a recipe page.
   Reads the base amounts from data-amount / data-unit, so the HTML stays the single source of truth. */
(function () {
  "use strict";

  const MIN_SERVINGS = 1;
  const MAX_SERVINGS = 8; // used when the page gives no data-max-servings

  // Rounds a scaled amount the way a person would cook with it.
  // value = scaled amount, baseAmount = amount for the recipe's base servings.
  function roundAmount(value, unit, baseAmount) {
    let result;
    switch (unit) {
      case "g":
      case "ml":
        if (value < 10) result = Math.max(1, Math.round(value));
        else if (value <= 100) result = Math.round(value / 5) * 5;
        else result = Math.round(value / 10) * 10;
        break;
      case "tsp":
      case "tbsp":
        result = Math.max(0.5, Math.round(value * 2) / 2);
        break;
      case "kg":
      case "l":
        result = Math.max(0.05, Math.round(value * 20) / 20);
        break;
      default:
        // Countable things (piece, can, or no unit like "2 Paprika"):
        // whole numbers, at least 1. If the recipe itself uses halves (0.5 Feta) or quarters
        // (0.25 onion), allow the same step size, so fewer portions never show a bigger amount.
        {
          const step = baseAmount % 1 === 0 ? 1 : baseAmount % 0.5 === 0 ? 0.5 : 0.25;
          result = Math.max(step, Math.round(value / step) * step);
        }
    }
    return result;
  }

  // For tests in Node; in the browser "module" does not exist and this line is skipped.
  if (typeof module !== "undefined") module.exports = { roundAmount };
  if (typeof document === "undefined") return;

  const root = document.querySelector("[data-recipe]");
  if (!root) return;

  const baseServings = Number(root.dataset.baseServings);
  const output = root.querySelector("[data-servings-output]");
  const minus = root.querySelector("[data-minus]");
  const maxServings = Number(root.dataset.maxServings) || MAX_SERVINGS; // cakes: 4, set in categories.json
  const plus = root.querySelector("[data-plus]");
  const stepper = root.querySelector("[data-stepper]");
  const amounts = root.querySelectorAll(".amount");
  const format = new Intl.NumberFormat(document.documentElement.lang || "de", { maximumFractionDigits: 2 });

  let servings = baseServings; // not remembered: every recipe opens with its base servings

  function update() {
    output.textContent = servings;
    minus.disabled = servings <= MIN_SERVINGS;
    plus.disabled = servings >= maxServings;

    amounts.forEach((el) => {
      const base = Number(el.dataset.amount);
      const unit = el.dataset.unit;
      let shown = base;                                   // base servings: show the original exactly
      if (servings !== baseServings && unit !== "pinch") { // pinches are never scaled
        shown = roundAmount(base * (servings / baseServings), unit, base);
      }
      el.textContent = format.format(shown);

      // Keep the unit's singular/plural right: 1 Dose, 2 Dosen
      const unitEl = el.nextElementSibling;
      if (unitEl && unitEl.classList.contains("unit")) {
        unitEl.textContent = shown === 1 ? unitEl.dataset.one : unitEl.dataset.other;
      }
    });
  }

  minus.addEventListener("click", () => { if (servings > MIN_SERVINGS) { servings--; update(); } });
  plus.addEventListener("click",  () => { if (servings < maxServings) { servings++; update(); } });

  stepper.hidden = false; // the stepper only appears when JavaScript works
  update();
})();
