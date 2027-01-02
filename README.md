# SNEAKR 3D

Immersive 3D sneaker storefront built with React, Vite, Three.js, React Three Fiber, Drei, Framer Motion, and Tailwind CSS.

This is a demo shop. Prices are sample amounts in INR. Checkout validates the form and then states that no payment is processed and no order is placed.

## Setup

```bash
npm install
npm run dev
```

The dev server prints a local URL, usually `http://localhost:5173`.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Typecheck and build the production bundle to `dist` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |

## Routes

- `/` home
- `/shop` collection, search, and category filters
- `/shop/:slug` product detail and 3D viewer
- `/customize` customization studio
- `/cart` cart
- `/checkout` demo checkout
- `/wishlist` saved pairs
- any other path shows the 404 page

Cart and wishlist persist in `localStorage` under `sneakr-commerce`.

## Project structure

```
public/
  models/sneakr-sneaker.glb   Draco-compressed sneaker
  draco/                      Draco decoder (from Three.js)
  images/products/            Product stills
  robots.txt
  sitemap.xml
src/
  components/                 Layout, product, and 3D pieces
  pages/                      Route screens
  data/                       Catalog and editorial copy
  store/commerce.ts           Cart and wishlist
  hooks/                      Motion, viewport, and device helpers
vercel.json                   SPA rewrites for client routes
```

## 3D asset credits

The sneaker GLB is an original model created for this project. Upper, midsole, outsole, laces, tongue, heel tab, and side accent are separate meshes so they can be recolored independently.

The Draco decoder in `public/draco` comes from the Three.js distribution and is MIT licensed.

Studio lighting uses `studio_small_09_1k.hdr` by Sergej Majboroda from Poly Haven, released under CC0.

No third-party sneaker scan is bundled. If you replace the model, use a CC0 or CC-BY file, keep part names (`Upper`, `Midsole`, `Outsole`, `Laces`, `Tongue`, `HeelTab`, `Accent`), and update this section plus the footer credit.

## Environment

The app needs no environment variables and no secrets. `.env.example` documents that. An optional `VITE_SITE_URL` is unused.

Canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml` currently point at `https://sneakr-3d.vercel.app`. After the Vercel project exists, replace that host with the real production domain.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, import the GitHub repo.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. `vercel.json` rewrites every path to `index.html`, so refreshing `/shop/aether-pulse` or `/checkout` does not 404.
5. After the first production deploy, update the host in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and the JSON-LD URLs in `src/pages/ProductPage.tsx`.

To update the live site, merge to `main`. Vercel rebuilds from that branch.

## Accessibility and motion

The layout uses semantic landmarks, labeled controls, visible focus, and keyboard-reachable dialogs. `prefers-reduced-motion` turns off the preloader animation, sneaker float, and cursor tilt. 3D canvases mount when they enter the viewport, and a product image is shown if WebGL or the model fails.
