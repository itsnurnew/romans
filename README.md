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

Image paths in code are relative (`images/...`) because the site is served from a
GitHub Pages subpath with Vite `base: './'`. Keep them relative.
