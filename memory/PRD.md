# RoboHand — Beat The Machine · PRD

## Original Problem Statement
Build a comprehensive, single-page Kickstarter-style landing site for an engineering thesis project: **"RoboHand: The Arduino Rock-Paper-Scissors Master"** — by Nazar (Lead Engineer) and Alisher (Lead Designer).

Visual identity: Cyber-Industrial dark theme — Deep Slate `#050505` background, Industrial Orange `#ff5e00` primary, Neon Cyan `#00f3ff` accent. Montserrat headers, Open Sans body. AOS scroll animations.

## User Choices (Dec 2025)
- **Stack:** React single-page app (not raw `index.html`)
- **Imagery:** Plain gray placeholders with clear `YOUR_IMAGE.jpg` swap-in comments
- **Language:** English
- **Extras:** None — strictly the brief

## Architecture
- **Frontend only** — pure marketing/landing page, no backend / DB / auth / integrations
- React 19 + Tailwind 3 + AOS (Animate On Scroll) + Lucide icons
- All sections componentized under `/app/frontend/src/components/`
- Single placeholder component (`ImagePlaceholder.jsx`) used for every image — comments above each usage tell the user exactly which photo to drop in

## What's Implemented (2025-12)
- **Navbar** — sticky, glassmorphism on scroll, smooth-scroll anchors, mobile menu toggle
- **Hero** — "BEAT THE MACHINE" headline, dual CTAs (Support Our Research + Read The Thesis), stat strip (5 fingers / 1× MCU / 2× servos), bottom marquee of tech keywords, hero image placeholder
- **Description** — 4 blocks: What it is / Problem / Why it Matters / Uniqueness (1 servo → 2 fingers linkage)
- **Technical** — Bento grid of 5 functional requirements (random gesture, sync fingers, start button, buzzer countdown, master switch) + 5 tech-stack items (C++, Servo.h, plywood, 2× servos, steel springs) + circuit placeholder + buzzer waveform
- **Timeline** — Alternating vertical timeline with 3 stages: Alpha (cardboard) → Beta (PVC) → Final (plywood) with image placeholders
- **Authors** — Two profile cards: Nazar (engineer) + Alisher (designer) with bios, skill tags, social link icons
- **Roadmap** — Terminal-styled card grid: CV camera, LCD scoring, Markov predictor, Wi-Fi telemetry + bottom funding CTA banner
- **Footer** — Project metadata + nav links

## Testing Status
Iteration 1 (frontend): **100% pass** — 12/12 review checkpoints. Zero console errors, all sections render, mobile menu works, all data-testids present.

## Backlog (P1 / P2)
- **P1:** User to drop in real photos by searching codebase for `YOUR_IMAGE.jpg` swap-in points (7 locations)
- **P2:** Add an optional contact / pledge form if user wants to collect emails
- **P2:** Add a small interactive RPS demo widget (play against the page) — deferred per user choice
- **P2:** Add real social URLs for author cards once provided

## Deployment Notes
The site is a pure React build → can be deployed as static via `yarn build` for GitHub Pages (rename `homepage` + use `gh-pages` branch) or as-is via Emergent.
