# ROMANS

Premium leather goods storefront for ROMANS (Roman Ahmed), design matched to the DAHOR reference.
Vite + React, plain CSS, state-based routing (no react-router). Deployed to GitHub Pages on push to `main`.

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Structure

- `src/App.jsx` — all pages and components (home, shop, product, cart, checkout, story, contact)
- `src/styles.css` — all styles (ivory/cognac palette, Cormorant Garamond + Jost)
- `public/images/products/` — product photos (`prod-*.jpg`)
- `public/images/categories/` — category tiles (`cat-*.jpg`)
- `public/images/hero/` — hero and For Him / For Her imagery
- `public/images/craft/` — atelier / craftsmanship imagery
- `public/images/brand/` — ROMANS logos

Image paths go through `asset()` in `src/assets.js` (see Image base URL below);
the default base stays relative (`./`) for the GitHub Pages subpath.

## Image base URL (one place to change)

Every image path in code goes through `asset()` from `src/assets.js`,
written relative to `public/` — e.g. `asset('images/products/prod-tote.jpg')`.
Images live in organized folders under `public/images/`
(products, categories, hero, craft, brand).

To serve all images from another host/CDN, set one env var and rebuild:

```bash
# .env
VITE_ASSET_BASE=https://cdn.example.com/assets
```

The folder structure under that base must mirror `public/`
(`images/products/...`, `images/brand/...`). Without the env var, the base
is Vite's `BASE_URL` (`./`), keeping paths relative for the GitHub Pages
`/romans/` subpath. The favicon in `index.html` uses `%BASE_URL%` for the
same reason.
