# Meiskin Design System

Meiskin's tokens, fonts, logos and visual rules, taken from the Celléris landing pages and the Shopify theme. Plain CSS with `--ms-*` custom properties, no framework required, plus a Tailwind CSS 4 theme and a shadcn/ui bridge for React apps. It serves the live overlay, the dashboard, landing pages, the theme and e-mails.

Open `index.html` in a browser (straight from disk, no build) to see everything.

Package name: `@meiskin/design-system`.

## Files

| File | Purpose |
|---|---|
| `DESIGN.md` | The rules: personality, color roles, type scale, space, radii, shadows, motion, components, do's and don'ts, dashboard tokens. Impeccable format (tokens in the frontmatter, rationale in the text). Written in pt-BR, because it is the brand book and is read by people who do not code. |
| `tokens.css` | Every custom property in `:root`: palette, semantic roles (light and `on-dark`), typography, space, radii, shadows, motion, broadcast scale and dashboard tokens (chart palette, status roles). Includes the `.ms-on-dark` class. |
| `fonts.css` | `@font-face` for Instrument Sans (400, 400 italic, 500, 600) and Playfair Display (400, 400 italic), pointing at `fonts/`. |
| `tailwind.css` | Tailwind CSS 4 `@theme inline` block that turns the roles into utilities (`bg-surface`, `text-ink`, `text-ink-muted`, `bg-positive`, `fill-chart-1`, `font-serif`, `rounded-ms-md`, …). |
| `shadcn.css` | The shadcn/ui variables (`--background`, `--primary`, `--chart-1`, `--sidebar`, …) pointed at Meiskin roles, for light and `.dark`. |
| `tokens.test.mjs` | Checks that every referenced token exists and that status and chart colors meet contrast targets. Run with `pnpm test` or `node --test`. |
| `fonts/` | 12 woff2 files (latin and latin-ext) and `OFL.txt` (SIL Open Font License 1.1). Source: `@fontsource/instrument-sans` and `@fontsource/playfair-display` 5.3.0. |
| `assets/logo-meiskin-black.svg`, `assets/logo-meiskin-white.svg` | Brand logo (copy of the file served by the site). |
| `assets/specimen/` | Site photos used only by the reference page. Apps use images from Shopify. |
| `index.html` | Reference page: palette, roles, type, space, radii, shadows, motion, base components, marquee, purchase notice, dashboard palette and status colors (light and dark). |
| `.impeccable/design.json` | DESIGN.md extensions for the impeccable panel (shadows, motion, component snippets). |

## Quick rules

- Use roles (`--ms-color-ink`, `--ms-color-surface`, `--ms-color-accent`, …) inside components, never hex or `--ms-palette-*`.
- On a dark background or over video, put `class="ms-on-dark"` on the container: the roles switch on their own.
- Always load `fonts.css` before `tokens.css`.
- No `color-mix()` and no relative colors in tokens: the OBS Chromium is older than current browsers.
- Details and rationale: `DESIGN.md`.

## Usage

### a) React app with Vite, Tailwind CSS 4 and shadcn/ui (the dashboard)

Add the package (today through a sibling folder; see "Distribution" below):

```json
"dependencies": { "@meiskin/design-system": "link:../../../meiskin-design-system" }
```

In the global stylesheet, after Tailwind:

```css
@import "tailwindcss";
@import "@meiskin/design-system/fonts.css";
@import "@meiskin/design-system/tokens.css";
@import "@meiskin/design-system/tailwind.css";
@import "@meiskin/design-system/shadcn.css";
```

`shadcn.css` defines the variables shadcn components read, so `shadcn add` components come out in Meiskin's colors without edits. Do not paste the default shadcn color values into the app's CSS; this file is the only source.

When the package is linked from a folder outside the app, allow Vite to serve it (`server.fs.allow`), or the fonts will 403 in development.

### b) The live overlay (OBS, 1080×1920)

```css
@import '@ds/fonts.css';
@import '@ds/tokens.css';

html {
  font-size: var(--ms-broadcast-root-size); /* 275%: 1rem looks the size it has on the site on a viewer's phone */
  background: transparent;
}
body, #root { background: transparent; }
```

- Wait for `document.fonts.ready` before showing the first notice, so the fallback font never goes on air.
- Animate only `transform` and `opacity`. No `backdrop-filter` and no `filter: blur` (the OBS video sits under the page and the blur cannot see it).
- For the dark version, wrap the notice or marquee in `<div class="ms-on-dark">`.
- Marquee: animation duration = width of one item group / `--ms-marquee-px-per-second` (90) at site scale. With the root at 275%, multiply the speed by the same scale (about 250px/s on the canvas).

### c) Plain HTML page (static landing page, e-mail test, prototype)

Copy `fonts.css`, `tokens.css` and `fonts/` and link them in `<head>`:

```html
<link rel="stylesheet" href="design-system/fonts.css">
<link rel="stylesheet" href="design-system/tokens.css">
```

E-mail clients often ignore custom properties and `@font-face`: use `tokens.css` as a lookup table and write literal values (hex, px) inline, with `Georgia, serif` and `Arial, sans-serif` as fallbacks.

### d) Shopify theme

The theme already loads Instrument Sans and Playfair Display through Shopify (`settings_data.json`: `text_font` and `heading_font`), so do not copy `fonts.css` or the woff2 files.

1. Copy `tokens.css` to the theme's `assets/ms-tokens.css`.
2. Load it in `layout/theme.liquid`, inside `<head>`, after the theme CSS: `{{ 'ms-tokens.css' | asset_url | stylesheet_tag }}`.
3. Use the variables in the theme's own CSS. The `--ms-` prefix does not collide with the theme's variables.
4. Section colors still come from the Shopify color schemes. Matching schemes: scheme-1 (porcelain), scheme-2 (white), scheme-4 (cocoa), scheme-5 (sand), scheme-6 (olive), scheme-8 (terracotta), the custom linen scheme and scheme-7 (campaign black).

## Distribution

- **Now:** consumers link the sibling folder (`link:`). The owner's npm settings forbid git dependencies (`allow-git=none`).
- **Docker builds** pass this folder as a named build context (`additional_contexts`) and copy it next to the app, so the `link:` resolves inside the image.
- **Later:** publish to a registry (GitHub Packages) and depend on a version range. The owner's 7-day release-age rule applies to new versions; exclude the `@meiskin` scope or publish ahead of time.

## Releases

Git Flow: `develop` for integration, `feat/<name>` from `develop`, `release/<version>` and `hotfix/<name>` into `master`, a `vX.Y.Z` tag per release, semantic versioning (a removed or renamed token is a major change). Conventional Commits in English, no co-author lines.

## Where the values come from

Measured on 16/11/2026 on meiskin.com (`/pages/lp-anti-olheiras`, `/pages/lp-clareador`, `/pages/lp-serum-peptideo`, `/pages/lp-4-produtos`, `/collections/black-friday`, home) and checked against the theme (`app/config/settings_data.json`, `app/assets/theme.css`, `app/assets/ltco-theme.css`, `src/shared/editorial.css`, `app/sections/scrolling-content.liquid`, `app/templates/collection.black-friday.json`). Each color in `tokens.css` notes its source. The dashboard tokens (section 10) were added on 13/12/2026 for the Meiskin dashboard.
