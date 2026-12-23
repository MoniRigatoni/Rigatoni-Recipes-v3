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

## Known Issues (list from 2026-12-14, to clean up later)
Phase 5 (Build) is almost done. What is still open:

**Recipe data**
- [x] Gulasch: "1 Volumen Zwiebeln" stays as it is (decided 2026-12-16: the meaning is clear).
- [x] Backpulver: now "1 Päckchen" (done in `banana-pancake.json`).
- [ ] Lexicon: check the Naringin claim (lemon or grapefruit) and add a source.
- [ ] Lexicon: check whether a book can be cited as a source (the source markers [1] currently only support web links). Claude found no support for the Naringin claim in lemon: Naringin is mainly in grapefruit, and lemon peel mostly has eriocitrin and hesperidin (ChemistryOpen 2021, doi 10.1002/open.202100223). The immune claim is now worded as "soll gut sein" (your change, 2026-12-16).
- [x] Photos: alt texts written 2026-12-16 as `"imageAlt"` in each recipe file (draft by Claude from the photos). Please read them and correct any wrong dish or ingredient. The "coming soon" placeholder photo has the alt "Platzhalterbild: Das Foto folgt noch"; change it when a real photo is added.
- [ ] Set the real effort ("Aufwand") and servings per recipe (see the first section above).

**Your decisions**
- [x] Spice chips as pills and the round step numbers: stay as they are (decided 2026-12-16). The pill shape is also the second signal that separates spices from ingredients, so keep it.
- [x] Installable app (PWA): decided 2026-12-16 to build it LATER, once the final logo, app icon and name exist. Reason: the cached pages of a PWA make testing harder while the design still changes. Not part of the rest of Phase 5.

**Tidying**
- [ ] Delete `src/css/background.jpg` (not used any more; Claude cannot delete files on your PC).
- [ ] Remove `src/styleguide.njk` (test page) before launch.
- [x] Lexicon page checked after the box colour change (2026-12-16): looks fine on desktop and phone.
- [x] Session log in the Claude project: new entry written 2026-12-16 (`claude/session-log-2026-12-16-phase-5-build-part-2.md`).

**Trading-card design round (2026-12-17), still open**
- [ ] Misclick risk on the list cards: the "Speichern" button sits inside the clickable card, so it is easy to save a recipe by accident when you meant to open it (or the other way round). Fix later, e.g. more space around the button, or a clearer separation between the card link and the button.
- [ ] Recipe page: give the save button the same look as on the list cards (grey button, grey/yellow star, "Speichern"/"Gespeichert").
- [ ] Vegetarian flags are a draft by Claude: check Berglinsen, Kürbissuppe, Linsenchilli (which Brühe?), Nudeln mit Gemüse (Parmesan uses animal rennet) and Żurek.
- [ ] Replace the English placeholder teaser ("Add here some fluff text about the recipes") in every recipe file with a real German text. The quotes „…“ are added by the CSS, do not type them.
- [x] (done 2026-12-23) Recipe list: the intro text and the empty "Gespeichert" message now say "Stern" instead of "Lesezeichen". ("ihr" stays: it is meant as plural, decided 2026-12-23.)
- [ ] Focus outlines on filter buttons and the stepper are still yellow (conflicts with "yellow = spice").
- [ ] Tidying: turn the button grey #EFEFED into a named colour variable; remove unused CSS (.save-btn, --color-tab-light/-dark, --color-star-off if unused); delete the unused Figma exports in `src/assets/icons/` (bookmark.svg, empty_tomato.svg, full_tomato.svg, veg.svg) or keep them as source files outside `src`.
- [ ] Card hover is still a placeholder (thicker frame); no feedback when tapping a card on phones.

**Later phases (stay placeholders until then)**
- Final logo, characters, icons and a better background picture.
- Real Impressum and Datenschutz texts and the contact email, before launch (Phase 8).
- Phase 6 (QA) starts only when you say so.
