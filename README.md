# The Motoring Gazette

> ## Status: 🟢 Completed
>
> <progress value="95" max="100"></progress>
> **Progress: 100%** — 8-car antique-newspaper site complete and deployed: profiles, 360° viewer, compare, search & filters, and sourced auction dispatches all working.
>
> **Live demo: https://geltrax69.github.io/1900s_NewsPaper_Style/**
>
> Note (2026-12-12): the Pages deploy itself succeeds, but the account's
> custom domain (`lalitsingh.me`) does not currently point at GitHub Pages,
> so the canonical URL redirects there and may 404 until the domain/DNS is
> sorted. The site builds and deploys on every push to `main` regardless.

<p align="center">
  <img src="docs/screenshots/front-page.png" alt="The Motoring Gazette — front page with masthead and 1959 Cadillac Eldorado feature" width="100%" />
  <br />
  <em>The front page — antique-newspaper masthead, lead story, and the interactive 360° Eldorado feature. Real screenshot of the running site.</em>
</p>

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React%2019-61DAFB?logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind%20v4-38BDF8?logo=tailwindcss&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

## Screenshots

<p align="center">
  <img src="docs/screenshots/auction-dispatch.png" alt="Auction Dispatch on the 1959 Cadillac Eldorado profile — Hershey result box" width="100%" />
  <br />
  <em>An Auction Dispatch on a car profile: sourced result reporting with a result panel, set as a boxed newspaper dispatch.</em>
</p>

<p align="center">
  <img src="docs/screenshots/market-watch-countach.png" alt="Market Watch sidebar on the 1974 Countach LP400 profile — 1989 Countach 25th Anniversary result, labelled as a different variant" width="100%" />
  <br />
  <em>The Market Watch sidebar on the Countach LP400 profile: the 1989 Anniversary car's Zoute result, double-ruled and labelled "Different Variant" so it never reads as an LP400 result.</em>
</p>

## What it is

The Motoring Gazette is a hash-routed single-page app that presents eight
verified classic-car profiles as an antique 1900s newspaper. Aged cream
paper, black ink, and serif typography dress up long-form articles, spec
panels, and galleries; the standout feature is an interactive 360° turntable
viewer built from 288 AI-generated studio frames (36 per car, 10° steps).
There are no photos of the real cars — every illustration is AI-generated and
credited as such throughout the site. Routes (`#/`, `#/1950s`, `#/car/<slug>`,
`#/compare`, `#/about`) work on any static host.

## What works (verified)

Verified by reading the source and by building the project locally:

- ✅ Hash-routed SPA with shareable article URLs — `App.tsx` + `useHashRoute` (`#/`, `#/1950s`, `#/1970s`, `#/car/<slug>`, `#/compare`, `#/about`)
- ✅ 8 verified car profiles (1957 Bel Air, 1959 Eldorado, 1955 300 SL, 1959 XK150, 1970 Challenger R/T, 1973 Carrera RS 2.7, 1974 Countach LP400, 1976 Golf GTI Mk1) — exact variants, specs with measurement standards (SAE gross / DIN / bhp), Collector's Note, source links (`src/data/cars.ts`)
- ✅ Interactive 360° car viewer — 36-frame turntables (10° steps, all 8 cars present), pointer-scrub with eased angle, flick momentum with friction decay, arrow-key glide, lazy preload via IntersectionObserver, no autoplay; reduced-motion users get direct snapping (`src/components/CarViewer360.tsx`)
- ✅ Search + decade/manufacturer/country filters with result counts, reset, and empty states (`src/components/FilterBar.tsx`)
- ✅ Two-car comparison table with difference highlighting (`src/components/ComparisonTable.tsx`)
- ✅ Full article pages — lead illustration, 4-image gallery with keyboard-accessible lightbox (Esc / ← / →), spec panel, related cars (`src/pages/Article.tsx`, `src/components/Lightbox.tsx`)
- ✅ Auction Dispatches — sourced 2026 auction-result reporting on four profiles (1959 Eldorado Biarritz sold $207,200 at Hershey; 1970 Challenger R/T Hemi $187,600 at Newport; 1973 Carrera RS 2.7 Touring $896,000 at Monterey; 1955 300 SL Gullwing unsold at Zoute), each with result box and source links (`src/data/auctionDispatches.ts`). A fifth piece, the 1989 Countach 25th Anniversary (€517,500 at Bonhams Zoute), runs on the 1974 Countach LP400 profile as a clearly labelled "Market Watch · Different Variant" sidebar — market context only, explicitly not an LP400 result. Original drafts preserved in `drafts/`, see `drafts/README.md`
- ✅ Archive sidebar — "From the Archives", design details, collector's vocabulary, labelled fictional motoring-club ad (`src/components/ArchiveSidebar.tsx`)
- ✅ Build pipeline — `npm install`, `tsc -b && vite build`, and `oxlint` all pass (0 errors, 2 warnings); no TODO/FIXME/stub code in `src/`
- ✅ Deployed to GitHub Pages by GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`); Vite base is `/1900s_NewsPaper_Style/`

## Tech stack

| Layer      | Tech                                      |
| ---------- | ----------------------------------------- |
| UI         | React 19 + TypeScript (strict)            |
| Styling    | Tailwind CSS v4 (`@theme` paper/ink tokens)|
| Build      | Vite 8                                     |
| Lint       | oxlint                                     |
| Data       | Static TypeScript modules (`src/data/`)    |
| Fonts      | ZT Bros Oskon 90s / Source Serif 4 / Space Mono (self-hosted) + JaneAusten script accent |
| Images     | 288 AI-generated turntable JPEGs + front/side/rear/interior per car |

## How to run

Requires Node.js 20+ (developed on Node 24). The Vite base path matches the
GitHub Pages project path, so the dev/preview server prints a URL ending in
`/1900s_NewsPaper_Style/` — open that exact URL.

```bash
npm install      # install dependencies
npm run dev      # development server (open the printed /1900s_NewsPaper_Style/ URL)
npm run build    # type-check + production build → dist/
npm run lint     # oxlint
npm run preview  # serve the production build
```

## What you can add more

- [ ] Pre-generate the 288-frame turntables in AVIF/WebP to cut the ~44MB image payload
- [x] Decide the parked Countach market-watch draft in `drafts/` — integrated as a labelled market-watch sidebar on the LP400 profile (issue #4); an LP400 result, when one appears, would still be the real prize
- [ ] Add a decade timeline or map view of the 8 cars for browsing by year
- [ ] Extend the comparison table to three cars or side-by-side 360° viewers
- [ ] Add share links (Open Graph images per car) for the hash routes
- [ ] Address the 2 remaining oxlint warnings in `CarViewer360.tsx` (React Compiler skipped hook)
- [ ] Add lint to CI (the Pages workflow builds on push; lint is local-only)

## Project structure

```
├── index.html                 # Vite entry
├── public/
│   ├── favicon.svg / icons.svg
│   ├── fonts/                 # self-hosted font files + fonts.css
│   └── images/cars/<slug>/    # front.jpg, side.jpg, rear.jpg, interior.jpg, spin/ (36 frames)
├── src/
│   ├── App.tsx                # route switch over useHashRoute
│   ├── main.tsx               # React entry
│   ├── index.css              # Tailwind v4 theme: paper/ink palette, fonts
│   ├── components/
│   │   ├── CarViewer360.tsx   # interactive 36-frame turntable viewer
│   │   ├── Chrome.tsx         # Masthead, EditionStrip, Navigation, Footer
│   │   ├── FilterBar.tsx      # search + decade/manufacturer/country filters
│   │   ├── ComparisonTable.tsx# two-car spec comparison
│   │   ├── Lightbox.tsx       # keyboard-accessible image lightbox
│   │   ├── ArchiveSidebar.tsx # archives, design detail, vocabulary, ad
│   │   └── CarBits.tsx        # shared car card fragments
│   ├── data/
│   │   ├── cars.ts            # 8 verified car profiles: specs, notes, sources
│   │   └── editorial.ts       # front-page / decade editorial copy
│   ├── hooks/useHashRoute.ts  # hash router
│   └── pages/
│       ├── Pages.tsx          # FrontPage, DecadePage, ComparePage
│       └── Article.tsx        # ArticlePage, AboutPage
├── drafts/                    # original auction-dispatch drafts + status note
├── docs/screenshots/          # real screenshots of the running site (README)
├── .github/workflows/deploy.yml # GitHub Pages deploy on push to main
└── package.json               # React 19, TS ~6.0, Tailwind 4, Vite 8
```

---
*README written after code audit on 2026-10-08; updated 2026-12-12 for the GitHub Pages launch and auction dispatches.*
