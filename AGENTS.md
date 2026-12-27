# AGENTS.md — Portfolio Project Guide

This document captures the owner's profile, design direction, hard UI rules, asset setup, and repository conventions for this portfolio website. Follow these guidelines for all future design and code changes.

---

## 1. Owner & Audience

- **Display Name**: `Subin Mohan Stanly Mohan` (casual Hero greeting: `Hi, I'm Subin.`)
- **Program & Location**: M.Sc. Automation and Robotics, **TU Dortmund University** (Dortmund, Germany)
- **Target Audience**: Balanced for **both Industry** (Robotics / Automation Werkstudent, internships, engineering roles) **and Research / Academia** (HiWi positions, Master's thesis, R&D labs)
- **GitHub Account & Repo**: `ChaosFreeze` — `https://github.com/ChaosFreeze/portfolio`
- **Email (Git author)**: `subinmohan77@gmail.com`

---

## 2. Core Design Direction & Hard Rules

### Aesthetic: Human-Crafted Warm Studio Editorial
The site must feel like it was thoughtfully designed and built by a real human engineer—**never** like a generic AI-generated sci-fi or SaaS dashboard template.

- **Palette** (defined in `design-tokens.json`):
  - Canvas: warm matte charcoal `#111113` with subtle analog film grain
  - Surfaces: `#18181B` / `#202024`
  - Text: warm ivory `#F3F1EC`, secondary `#A29E96`, muted `#706C65`
  - Primary accent: warm studio crimson `#E0454A` (pulled directly from the avatar's red hoodie so the character blends naturally into the site)
  - Availability indicator only: soft sage `#68B984`
- **Typography**:
  - Display accents: `Instrument Serif` (italic)
  - Primary UI & body: `Plus Jakarta Sans`
  - Monospace (used sparingly for years and modal metadata only): `JetBrains Mono`

### Strict Do-Nots (Explicit Owner Feedback)
- **Do NOT surround the avatar with any box, card, border, terminal window, or floating HUD widgets.**
- **Do NOT put a holographic grid pedestal under the avatar.**
- **Do NOT put text, titles, descriptions, metric boxes, tech chips, or buttons on the project cards.** Project cards must remain pure, clean visual pieces; all wording belongs inside the Project Story modal opened on click.
- **Do NOT use robotic/AI-template clichés** such as `01 // SECTION_NAME` prefixes, `DOMAIN_01`, `SEND A DIRECT TRANSMISSION`, `BASE STATION`, fake GPS/telemetry callout cards, macOS traffic-light dots, or glowing neon cyan/emerald buttons.

---

## 3. Hero Avatar & Parallax Architecture

### Avatar Specification
- Represents Subin using his **full-body standing Snapchat Bitmoji avatar** (wavy black hair, black/silver wire-rimmed glasses, beard, open red zip-up hoodie over white t-shirt, black cropped pants, black-and-white sneakers).
- **Standalone placement**: Stands freely on the open Hero canvas with only a soft ground contact shadow and faint ambient depth arcs behind him.
- **Live waving hand**: The avatar waves its raised right hand smoothly on load and actively on hover/click.
  - Implemented via two aligned transparent PNG layers (`466×1026`):
    - `assets/avatar-body.png` (layered in front, including the red hoodie cuff)
    - `assets/avatar-hand.png` (layered behind the cuff, pivoting seamlessly at `transform-origin: 17.33% 32.18%`)
  - Reference full assets also kept in `assets/`:
    - `assets/avatar-waving.png` (single merged waving transparent PNG)
    - `assets/avatar-fullbody-transparent.png` (original standing transparent cutout)

### Parallax & Hybrid 3D Roadmap
- **Full-page multi-layer parallax**:
  - Hero: smooth `requestAnimationFrame` scroll + cursor parallax separating the ambient background arcs (`-0.16` scroll / `-18px` cursor), standalone avatar (`-0.08` scroll / `+16px` cursor), and Hero copy (`+0.04` scroll).
  - Selected Work: asymmetric staggered 2-column gallery with differential scroll speeds (`-0.05` left column, `+0.06` right column).
  - Must respect `prefers-reduced-motion: reduce` (disables parallax transforms and hand-wave animations).
- **Hybrid 3D Future Option**: Keep the avatar as fast, exact-likeness 2.5D layered parallax; if upgrading to a React/Next.js production build later, an optional lazy-loaded interactive 3D WebGL robot/kinematic arm canvas (e.g., `@react-three/fiber` + URDF/GLB) may be added without hurting initial load time.

---

## 4. Required Portfolio Sections & Content Status

1. **Hero & Availability**: Greeting, full name, TU Dortmund M.Sc. intro, CV download, social links, standalone waving avatar.
2. **Selected Work (Featured Projects)**: 4 pure visual, wordless project cards in a staggered parallax grid; clicking any card opens a Project Story modal with challenge, approach, highlights, and GitHub link.
3. **What I Work With (Tools & Stack)**: Clean editorial columns covering Robotics (`ROS 2`, `Nav2`, `MoveIt 2`, `Gazebo`, `Isaac Sim`), Control & Modeling (`NMPC`, `LQR`, `CasADi`, `MATLAB/Simulink`, `EKF`), Perception (`3D SLAM`, `OpenCV`, `PCL`, `PyTorch`), and Embedded & Industrial (`C++20`, `Python`, `STM32`, `TIA Portal`, `OPC-UA`, `Docker`).
4. **Journey (Education & Experience)**: Clean horizontal rows covering TU Dortmund M.Sc. Automation & Robotics, undergraduate studies, and research/internship roles.
5. **Research & Notes**: Understated reading list for seminar papers, lab benchmarks, and preprints.
6. **Contact**: Direct links (Email, GitHub, LinkedIn, Google Scholar) and minimal underlined contact form.

> **Placeholder Content Policy**: Project details, HiWi/internship entries, research items, social URLs, and contact email currently use tailored TU Dortmund Automation & Robotics placeholders. Keep them clearly structured so real projects, photography/renders, CV PDF, and links can be swapped in cleanly when provided.

---

## 5. Repository Structure & Workflows

```text
/home/subin/portfolio/
├── AGENTS.md                           # This file
├── design-tokens.json                  # Canonical palette, typography, avatar & parallax tokens
├── Dockerfile                          # Multi-stage Node 22 Alpine container (dev, builder, runner)
├── docker-compose.yml                  # Local Dockerized dev workflow (binds 127.0.0.1:3000)
├── next.config.ts                      # Dual Vercel / GitHub Pages (GITHUB_PAGES=true) config
├── package.json                        # Next.js App Router + TypeScript + Tailwind CSS v4 + Vitest
├── vitest.config.ts                    # Vitest + React Testing Library (jsdom) config
├── public/assets/
│   ├── avatar-body.png                 # Waving avatar body layer (front)
│   ├── avatar-hand.png                 # Waving avatar right hand layer (pivots behind cuff)
│   ├── avatar-waving.png               # Combined transparent waving avatar
│   └── avatar-fullbody-transparent.png # Original standing cutout
├── src/
│   ├── app/
│   │   ├── blog/                       # Blog index (/blog) and SSG article pages (/blog/[slug])
│   │   ├── globals.css                 # Tailwind v4 @theme tokens, grain overlay & wave keyframes
│   │   ├── layout.tsx                  # next/font/google self-hosted fonts & metadata
│   │   └── page.tsx                    # Portfolio composition
│   ├── components/                     # Navbar, Hero, ParallaxController, SelectedWork, BlogList, etc.
│   ├── data/                           # portfolio.ts & blog.ts typed content & placeholders
│   └── lib/assets.ts                   # basePath-aware asset URL helper
└── tests/
    ├── setup.ts                        # Testing Library & jsdom setup
    ├── unit/                           # Unit tests (helpers, data invariants, isolated components)
    └── integration/                    # Integration tests (full page & multi-component user flows)
```

### Testing Policy (Mandatory)
- **Always create tests for new or modified code**: Every new feature, route, component, helper, or bug fix must include corresponding unit tests (`tests/unit/`) and/or integration tests (`tests/integration/`).
- **Test first, before running**: Always run the test suite inside Docker (`docker compose run --rm portfolio npm test`) and confirm all tests pass **before** starting the dev server (`docker compose up`), running production builds, or previewing changes.

### Local Docker Preview, Builds & Figma Sync
- **Runtime Guardrail (WSL)**: Do **NOT** install Node.js, npm, or frontend runtimes locally in WSL. Run all installs, tests, dev servers, typechecks, linters, and builds inside the `node:22-alpine` Docker container via `docker compose`.
- **Tests / Typecheck / Lint / Builds inside Docker** (run tests first):
  - `docker compose run --rm portfolio npm test` (or `npm run test:unit` / `npm run test:integration`)
  - `docker compose run --rm portfolio npm run build` (run before `typecheck` on clean checkouts so `.next/types` is generated)
  - `docker compose run --rm portfolio npm run typecheck`
  - `docker compose run --rm portfolio npm run lint`
  - `docker compose run --rm portfolio npm run build:gh-pages` (static export to `out/` for GitHub Pages)
- **Start dev server (Docker — after tests pass)**: `docker compose up --build` → `http://127.0.0.1:3000/`
- **Cleanup**: Run `docker compose down` when finished previewing so containers don't stay running in the background. Keep `.next/`, `out/`, and `*.tsbuildinfo` untracked.
- **Figma capture mode** (for clean imports via `html.to.design` plugin):
  - `http://127.0.0.1:3000/?capture=1` — freezes parallax and waving hand at a clean pose and hides the fixed grain overlay.
  - `http://127.0.0.1:3000/?capture=1&modal=0` — opens the first Project Story modal for capture.
- **Figma File**: `https://www.figma.com/design/sCMoq0lLfiLgT4TYZLk1Xb` (Starter plan).

### Git & Deployment Conventions
- **Default branch**: `main` (renamed from legacy `master`; full history from the previous React portfolio is preserved—do not force-push).
- **GitHub Pages**: `https://chaosfreeze.github.io/portfolio/` is currently configured to serve from the legacy `gh-pages` branch unless switched to `main`.
- **Token Hygiene**: Keep `design-tokens.json` in sync whenever palette, typography, or parallax values change.
