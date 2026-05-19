# Status Luxury Cars — Claude Code project notes

A vanilla HTML/CSS/JS marketing site for a luxury car rental brand operating in Kampala, Entebbe, and Jinja, Uganda. Built without a framework on purpose — it should stay easy to read, easy to host, and impossible to break with a dependency update.

## Architecture at a glance

```
index.html ──┬─► src/css/*.css        (5 ordered files: tokens → base → components → layout → responsive)
             ├─► src/js/app.js        (module; renders fleet & filters from JSON)
             └─► src/data/cars.json   (the fleet — edit here, not in markup)
```

The fleet grid and filter chips render at runtime from `src/data/cars.json`. The rest of the page (hero, experience, booking, footer) is static HTML.

## Conventions

- **No build step.** Don't introduce one without asking. Vanilla CSS, vanilla JS modules, browser-native everything.
- **Design tokens live in `src/css/tokens.css`.** Never hardcode a color or font; use a `--var`.
- **Components are CSS-class-based**, not Web Components. Keep selectors flat (`.car-card`, `.filter-chip`).
- **The accent is `--accent` (#b8242a, oxblood red).** White is the secondary accent (`--white`). Don't drift into other reds.
- **Fonts:** Instrument Serif (display, italic emphasis), Geist (sans body), Geist Mono (eyebrows/labels). Don't add a fourth. Instrument Serif ships at weight 400 only — don't request 300/500/600 on display rules or the browser will synthesize them poorly.
- **Radius scale is intentionally limited to 4 values** (`--radius-sm/md/lg/xl` = 10/12/16/24). Don't introduce other pixel values for `border-radius`; reuse a token.
- **No emojis in copy.** The tone is restrained editorial.
- **All car images come from public CDN URLs** (currently Higgsfield CloudFront). If a new car needs an image, generate one with the same aesthetic — soft cream studio, side profile, no logos.

## Voice & copy guidance

When writing copy for this site, match the existing tone:
- Confident, short, slightly literary
- Italic emphasis on a single key word per heading (uses Fraunces' italic)
- No exclamation marks
- Avoid "luxury" as an adjective in copy (the brand name carries it)
- Real Ugandan place names — Kampala, Entebbe, Jinja, Kololo, Lake Victoria

## Common tasks

- **Add a car** → edit `src/data/cars.json`, add object to `fleet[]`. Make sure `category` matches one in `filterCategories`.
- **Change color/spacing** → `src/css/tokens.css`.
- **New section** → add markup to `index.html`, scoped styles to `src/css/layout.css`, responsive rules to `src/css/responsive.css`.
- **Interactive behavior** → extend `src/js/app.js`. Keep it small; if it grows past ~200 lines, split into modules under `src/js/`.

## Don't do

- Don't add Tailwind, React, Vue, Astro, or any build tooling without explicit permission.
- Don't replace images with copyrighted stock photos. Generate new ones or use licensed assets.
- Don't change typography choices (Fraunces / Geist / Geist Mono) without discussion — they define the brand.
- Don't add browser storage (`localStorage`, `sessionStorage`) — this is a marketing site, not an app.
- Don't introduce `<form>` tags with `action` attributes for booking until there's a real backend endpoint to receive them. Use `onClick` handlers and a fetch instead.

## Deployment

Vercel via `vercel.json` (static, no build). The GitHub repo auto-deploys on push to `main`.

## Future direction (when asked)

- A real booking endpoint (Vercel serverless or a Next.js conversion)
- WhatsApp Business handoff for concierge (consistent with Gilbatini's other client work)
- A member dashboard route (would justify a framework — Next.js + Supabase, matching AlgoriOffice's stack)
