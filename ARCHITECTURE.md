# ARSNL — Architecture

Static, dependency-free site. No build step.

```
index.html          Single-page storefront (all sections)
css/style.css       Design tokens, layout, animation, responsive rules
js/main.js          Scroll reveals, parallax, mobile menu, drop filters
assets/             Campaign imagery (SVG-wrapped JPEGs in repo)
docs/               Screenshots
sitemap.xml         Search-engine sitemap
robots.txt          Crawler rules
```

## Sections (in order)
Ticker → Header/nav → Hero → The Drop (filterable) → Marquee →
Lookbook → Categories → Manifesto/stats → About → Gallery →
FAQ → Store + drop alerts → Footer (sitemap links)

## Behaviour
- IntersectionObserver scroll reveals (`.reveal` → `.in`)
- Hero parallax + slow zoom; card/category/gallery hover zoom
- Drop filter buttons (All / Hoodies / Tees / Denim)
- Mobile menu under 760px; `prefers-reduced-motion` respected
- Drop-alert form is front-end only (no backend yet)

## Notes
- Concept site based on @arsnl.sa feed (checked 9 Dec 2026).
- No invented prices; imagery is generated campaign-style.
- Future: product pages, cart/checkout, Arabic RTL, CMS.
