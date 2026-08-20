# Pure Vital Body — Astro Project

## ⚠️ IMPORTANT: How to deploy this WITHOUT running npm locally

This project could not be tested locally in the environment that built it
(no network access to npm registry). The code follows Astro's standard
conventions exactly, but **the safest way to deploy is to let Cloudflare's
own servers run the build** — not your phone/Termux — to avoid the same
friction that happened with the previous Astro attempt on lindyaihub.xyz.

## Recommended deployment path (no local build required)

1. Create a new GitHub repository (e.g. `purevitalbody-astro`)
2. Upload every file/folder in this ZIP to that repository, preserving
   the exact folder structure (`src/`, `public/`, `package.json`,
   `astro.config.mjs`)
3. Go to **Cloudflare Dashboard → Workers & Pages → Pages**
4. Click **Create a project → Connect to Git**
5. Select the new repository
6. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build` (auto-filled if you pick Astro preset)
   - **Build output directory:** `dist`
7. Click **Save and Deploy**

Cloudflare will install dependencies and run the build on its own servers.
You never need to run `npm install` or `npm run build` yourself.

## Alternative: build it once on a real computer

If you ever have access to a laptop/desktop with Node.js installed:

```bash
npm install
npm run build
```

This produces a `dist/` folder of plain static HTML/CSS files, which you
can then zip and upload to Cloudflare Pages exactly the same way you've
been doing with the plain-HTML version (Upload assets → drag the zip).

## Project structure

```
src/
  layouts/Layout.astro     — shared <head>, Nav, Footer wrapper
  components/Nav.astro     — site navigation
  components/Footer.astro  — site footer
  styles/global.css        — all site CSS (loaded once, not per-page)
  pages/                   — one .astro file per URL, matches the
                              current site's URL structure exactly
public/
  favicon.svg, robots.txt, _headers, _redirects, sitemap.xml
```

## Why this fixes the earlier CSS-not-loading problem

The plain-HTML version had CSS inlined into every single page as a
workaround for a Cloudflare asset-loading issue. Astro's build system
bundles and correctly hashes CSS automatically — this is a proper,
permanent fix rather than a workaround, and it also makes every page
smaller since CSS is no longer duplicated 26 times.
