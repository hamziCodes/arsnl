# Architecture

Static single page, no build step.
- `index.html` — all sections
- `css/style.css` — brand tokens, three type voices, stitch pattern,
  phone-first breakpoints (760px)
- `js/main.js` — scroll reveal, mobile menu, piece filters
- `assets/` — real imagery extracted from designer PDFs
  (SVG-wrapped JPEGs in the repo so pushes stay text-only)
- `docs/` — desktop/mobile screenshots

Sections: ticker, hero, pieces (filterable), collection editorial,
concept, tags & packaging, social, discount, store route, FAQ, footer.
Mobile: hero photo on top with face clear, type below on solid ground,
full-width 54px buttons, scrollable filter row, 20px gutters.
