# Agent brief

Static mockup of the new GAP (GNAT Academic Program) registration form.
Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies.

## Files

- `index.html`: all page content. The three level cards are the three `<article class="tier">` blocks.
- `css/style.css`: all styling. Colors and fonts are the variables at the top of the file.
- `js/form.js`: level switching, validation, confirmation screen. Per-level wording is in the `TIERS` object.
- `js/countries.js`: country list.

## Rules

- Keep it static. Do not add a build step, a framework or a package.json.
- The form must not send data anywhere. It is a mockup.
- Keep the mockup ribbon and the `noindex` meta tag until the owner says otherwise.
- Wording: plain, short sentences. No em dashes.
- If you change what a level gets or asks, change the card in `index.html` and the matching entry in `TIERS` together.
- Check the page at 1400 px and at 390 px wide before you finish.
- Do not add any AI attribution to commits, files or pull requests.
