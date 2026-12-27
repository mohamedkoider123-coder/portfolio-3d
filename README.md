# Khodair 3D Portfolio

Personal portfolio site: React 19 + Vite + three.js / React Three Fiber, with GSAP for motion.

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
npm run dev      # local dev server with hot reload
```

## Build

```bash
npm run build    # outputs a production build to dist/
npm run preview  # serve the production build locally
```

## Deploying

The build is a static site: `npm run build` produces `dist/`, which can be served by any static host
(GitHub Pages, Netlify, Vercel, Cloudflare Pages, or plain nginx).

`inline.mjs` is a helper that inlines the built `dist/` output into one self-contained HTML file:

```bash
npm run build && node inline.mjs dist
```

## Project layout

- `src/components/` — page sections and UI (hero, intro, laptop section, nav, marquee)
- `src/components/three/` — 3D scenes and models (laptop, robot reveal, chrome blobs)
- `src/data/content.js` — all site copy, links and project/certificate data
- `src/lib/` — helpers for assets, blob shapes and WebGL detection
- `public/` — static assets (images, `robot.glb`, favicon)
- `src/styles.css` — all styling

The 3D sections check for WebGL support and fall back to a static image when it is unavailable.
