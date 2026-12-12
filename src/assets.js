// Central base URL for every image on the site.
//
// All image paths in code are written relative to the public/ folder,
// e.g. asset('images/products/prod-tote.jpg'). They are resolved against
// ASSET_BASE, so moving images to another host/CDN later means changing
// ONE place:
//
//   VITE_ASSET_BASE=https://cdn.example.com/assets   (in .env, then rebuild)
//
// The folder structure under the new base must mirror public/
// (images/products/..., images/brand/..., etc.).
// Without the env var, the base is Vite's BASE_URL ('./'), which keeps
// paths relative so the site works from the GitHub Pages /romans/ subpath.
const rawBase = import.meta.env.VITE_ASSET_BASE ?? import.meta.env.BASE_URL ?? './'

export const ASSET_BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export function asset(path) {
  if (!path) return path
  // Absolute/external URLs pass through untouched.
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return ASSET_BASE + path.replace(/^\//, '')
}
