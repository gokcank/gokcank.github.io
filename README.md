# Hasan Gökcan KAHRAMAN — Portfolio

Personal bilingual (TR/EN) portfolio website built with **Next.js 16**, **React 19**, **TypeScript**, and custom **SCSS Modules** using the **Gokcan Editorial Bento** design system (`Space Grotesk`, `Inter`, and `JetBrains Mono`).

🌐 **Live Website:** [https://gokcank.github.io](https://gokcank.github.io)

---

## 🚀 Key Features

- **Editorial Bento UI:** Zero-framework-lock custom CSS tokens and SCSS Modules with Space Grotesk headings, Inter body copy, and JetBrains Mono metadata.
- **Bilingual Support (i18n):** Turkish (`/tr/`) and English (`/en/`) localization powered by `next-intl`, plus automatic browser-language detection at `/`.
- **Interactive Platform Filter:** Live client-side filtering across `All`, `Android`, `Linux`, and `Web` categories inside an asymmetric Bento grid.
- **Dynamic Live Header:** Sticky navigation with real-time `Europe/Istanbul` clock, route-aware active indicators, mobile drawer, theme toggle, and locale switcher.
- **Dual Themes:** Dark charcoal (`#0B0F14`) default and warm light (`#F7F6F2`) with teal/emerald accents (`#14B8A6` / `#10B981`).
- **11 Showcase Projects:** Ad-free Android apps, Linux desktop utilities, and interactive web applications with icons, screenshot galleries, technical specs sidebars, and bilingual case studies.
- **Multi-Platform Identity:** Asymmetric About Bento layout, 3 core focus pillars, categorized toolkit grid, verified metrics, and live GitHub activity stats.
- **Continuous Deployment:** Automated CI build verification and GitHub Pages static deployment via GitHub Actions.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Static Export)
- **Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling & Typography:** SCSS Modules, Custom CSS Design Tokens & `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- **Internationalization:** `next-intl`
- **Hosting & CI/CD:** GitHub Pages & GitHub Actions

---

## 📂 Featured Projects

1. **[Fake Hunter](https://github.com/gokcank/Fake-Hunter)** — Zero-internet-permission, dual-variant hardware verification and anti-fraud toolkit for Android (`Kotlin • Compose • Shell`, `v1.1.0`).
2. **[Curalis](https://github.com/gokcank/Curalis)** — Local-first personal medication & health tracker with TİTCK lookup and optional encrypted backups (`Kotlin • Compose`, `v1.11.1`).
3. **[Evir](https://gokcank.github.io/evir/)** — Ad-free, offline-capable bilingual (TR/EN) browser photo toolkit for cropping, adjusting, redacting, converting, and cleaning metadata (`TypeScript • Vite • GPL-3.0`).
4. **[Ebru Studio](https://gokcank.github.io/ebru-studio/)** — Zero-dependency Canvas 2D & TypeScript browser art toy simulating traditional Turkish marbling (`TypeScript • Canvas 2D`).
5. **[ValutaRate](https://play.google.com/store/apps/details?id=com.gokcank.valutarate)** — Ad-free currency tracker and converter powered by official TCMB rates with 4-language UI (`Kotlin • Compose`, `v1.3.1`).
6. **[OptiDoc](https://play.google.com/store/apps/details?id=com.gokcank.optidoc)** — Offline-first, ad-free ML Kit document scanner & OCR app with PDF/JPEG/TXT export (`Kotlin • Compose`, `v1.3.2`).
7. **[AstroYorum](https://play.google.com/store/apps/details?id=com.gokcank.astroyorum)** — Ad-free Turkish AI-assisted astrology and tarot app backed by Supabase & Groq (`Kotlin • Compose`, `v1.1.4`).
8. **[TriviaQuiz](https://play.google.com/store/apps/details?id=com.gokcank.triviaquiz)** — Offline-first, ad-free Turkish trivia game with 433 questions and 2-player Pass & Play (`Kotlin • Compose`, `v1.2.2`).
9. **[SatSort](https://github.com/gokcank/SatSort)** — Open-source Linux Qt6/PySide6 SatcoDX (`.sdx`) satellite channel list editor with APT repo (`Python • Qt6`, `v1.1.0`).
10. **[Project Nucleus](https://gokcank.github.io/Nucleus/)** — *Archived* (`v1.0.0`) — Modular 16-widget Linux desktop control center and documentation showcase (`Tauri • Rust`).
11. **[NotesAssistant](https://github.com/gokcank/NotesAssistant)** — *Paused* (`v1.0.0`) — Offline-first Android notes and checklist prototype with biometric lock and Drive sync (`Kotlin • Compose`).

---

## 💻 Local Development

### Prerequisites
- Node.js 20+
- npm

### Setup
```bash
# 1. Clone the repository
git clone git@github.com:gokcank/gokcank.github.io.git
cd gokcank.github.io

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The site will be available at `http://localhost:3000`.

### Production Build
```bash
npm run build
```
Generates the static export in the `out/` directory for GitHub Pages deployment.

---

## 📄 License

This repository is maintained by **Hasan Gökcan KAHRAMAN**. All rights reserved.
