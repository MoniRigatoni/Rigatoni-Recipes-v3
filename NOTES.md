# Notes for Moni (to do later)

## Placeholder difficulty ratings
All recipes except **pizza** (Einsteiger, real value) got a RANDOM difficulty (1 to 3 stars) on 2026-12-13.
They are only there so the stars and the filter can be tested. Please set the real value for each recipe:
open `src/_data/recipes/<recipe>.json` and change `"difficulty"` to 1, 2 or 3 (or `null` = no stars).

Also still placeholders: `"servings": 2` on the 26 recipes other than pizza.
Time (`"time"`, in minutes) is hidden for now and still empty in 26 recipes.

## Background picture (left and right of the content)
Placeholder: the pepper photo from v2.0, cut into `src/css/bg-left.jpg` and `src/css/bg-right.jpg`.
It works but is "not ideal". Find a better picture later (idea: own photo, red and yellow tones, soft and bright).
To swap it: replace the two files (same names) or change the two `background-image` lines in `src/css/style.css`.
