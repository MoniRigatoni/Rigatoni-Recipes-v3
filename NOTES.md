# Notes for Moni (to do later)

## Placeholder effort ratings ("Aufwand")
Shown on the site as "Aufwand" since 2026-12-14 (before: "Schwierigkeit"). In the code it is called `effort` (data: `src/_data/effort.json`, stars: `src/_includes/effort-bar.njk`).
All recipes except **pizza** (real value) got a RANDOM effort rating (1 to 3 stars) on 2026-12-13.
They are only there so the stars and the filter can be tested. Please set the real value for each recipe:
open `src/_data/recipes/<recipe>.json` and change `"effort"` to 1 (Fix gekocht), 2 (Braucht Zeit) or 3 (Aufwändig), or `null` = no stars.

Also still placeholders: `"servings": 2` on the 26 recipes other than pizza.
Time (`"time"`, in minutes) is hidden for now and still empty in 26 recipes.

## Effort icons (replace the stars)
Stars usually mean "how good is it", so 3 stars could be read as "best recipe" instead of "Aufwändig".
Later: replace the stars with an icon that fits "Aufwand" (ideas: 1 to 3 small pots, or a fill bar).
KEEP the yellow color (`--color-star`, `--color-star-line`, `--color-star-off` in `src/css/style.css`; rename them when the icon changes).
Only `src/_includes/effort-bar.njk` and the star rules in `style.css` need to change.

## Background picture (left and right of the content)
Placeholder: the pepper photo from v2.0, cut into `src/css/bg-left.jpg` and `src/css/bg-right.jpg`.
It works but is "not ideal". Find a better picture later (idea: own photo, red and yellow tones, soft and bright).
To swap it: replace the two files (same names) or change the two `background-image` lines in `src/css/style.css`.

## Footer, Impressum and Datenschutz (placeholders)
The footer has placeholder content: links to Impressum and Datenschutz, a "Kontakt" link (appears once `contactEmail` in `src/_data/site.json` is filled), and the copyright line.
`src/impressum.njk` and `src/datenschutz.njk` only say "Platzhalter". Before launch (Phase 8) they need real texts.
In Germany a website normally needs a real Impressum (name and address of the person responsible), and the Datenschutz text must say which data is stored.
Claude is not a lawyer: check the rules or use a generator (for example from the e-recht24 site) and decide yourself.
The new site has NO visitor statistics (Umami from v2.0 was dropped on 2026-12-13) and loads no fonts from Google (Geologica is hosted on the site itself), so the Datenschutz text can stay short.
If you ever add statistics or an external service again, it must be added to the Datenschutz text first.

## Feature idea for later: "Kids" recipes
Not planned for v3.0 yet, only a reminder (added 2026-12-14, details decided the same day).
- NO own section: kids recipes stay in their normal category (Alltag, Specials, Backen) and blend in with the others.
- They get a "kids" marker instead (idea: a field like `"kids": true` in the recipe file).
- Look: like finding a legendary item in a game. A colorful icon on the recipe (defined later)
  and a different background color, both on the recipe page and on the recipe card in the list.
- Recipe list: one more filter button that shows only the kids recipes.
- Still open: which icon and which background color (keep red and yellow reserved for ingredient and spice chips).
