# gokcank-portfolio

Personal bilingual (Turkish/English) portfolio site, a static Next.js export served by GitHub Pages at https://gokcank.github.io/.

## Build & test
- `npm install` (CI uses `npm ci`, Node 20).
- `npm run dev` → http://localhost:3000 (`/tr`, `/en`).
- `npm run build` → static export in `out/` (`output: "export"` and `trailingSlash: true` in `next.config.mjs`). CI runs exactly this.
- Every push to `main` runs `.github/workflows/ci.yml` and `.github/workflows/deploy.yml` — a push goes live.

## Layout
- Custom **Gokcan Editorial Bento** design system using SCSS Modules, CSS custom properties (`src/resources/custom.css`), and `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono` isolated in `src/resources/fonts.ts`) — `@once-ui-system/core` and `react-icons` were completely removed.
- Site settings (`baseURL`, enabled routes, display options) live in `src/resources/once-ui.config.ts`; core identity/social data in `src/resources/content.tsx`; localized UI copy in `messages/tr.json` & `messages/en.json` (`next-intl`); project MDX case studies in `src/app/[locale]/work/projects/{tr,en}/`.
- Shared project catalog/platform mapping/icon map lives in `src/components/work/projectCatalog.ts` (`WorkCatalog.tsx` handles live `All`/`Android`/`Linux`/`Web` filtering).
- `public/index.html` is a hand-written root redirect to `./tr` or `./en` (static export has no server redirect; do not re-create `src/app/page.tsx`).

## Project rules
- Never remove or rename `public/app-ads.txt` or the Google verification HTML file in `public/`: Play Store apps' ad authorisation and Search Console depend on them. Changing the site URL requires a coordinated update of the store listings — ask first.
- Describe projects as **"AI-Assisted"** (both **Vibecoder** and **AI-Assisted** are kept; no "100% AI Generated" or absolute statements about not knowing how to code).
- Texts change in Turkish and English together.
- Check social/OG preview images after changing branding (use PNG/JPG, never SVG).

## Status (as of 2026-12-29)
- Project status: **maintenance** (full content sync + Stitch **Editorial Bento** redesign live `2026-12-09`; packages/security updated and **Evir** added locally `2026-12-29`).
- 28 TR/EN pages (`11` showcase projects: Fake Hunter, Curalis, Evir, Ebru Studio, ValutaRate, OptiDoc, AstroYorum, TriviaQuiz, SatSort, Project Nucleus [Archived], NotesAssistant [Paused]; RepoArena excluded).

## Open items
- Visual layout and client-side interactive clicks (theme toggle, mobile drawer, platform filter buttons) verified in built/live HTML only — not yet verified in a real/automated Chromium browser.

## More context
Background, decisions and history are in the second brain: `/home/gokcank/ikinci-beyin/projects/gokcank-portfolio.md` (read on demand).
