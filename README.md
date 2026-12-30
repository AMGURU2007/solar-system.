# Solar System Explorer

> Semester III Individual Web Development Capstone Project | KG College of Arts and Science | Batch 2025–28 (Academic Year 2026–2027)

## Live Demo
- **GitHub Repository:** `https://github.com/AMGURU2007/solar-system.`
- **GitHub Pages:** `https://amguru2007.github.io/solar-system./` *(enable in Settings → Pages)*
- **Netlify (Primary):** *Pending user deploy via `netlify.toml` (connect GitHub repo on app.netlify.com)*
- **Vercel (Backup):** *Pending user deploy via `vercel.json` (import GitHub repo on vercel.com)*

## Student Metadata
| Field | Details |
| :--- | :--- |
| **Project Title** | Solar System Explorer |
| **Student Name** | GURUPRASATH A M |
| **Register Number** | 25BCS217 |
| **Trainer In-Charge** | Ms. Gowri |
| **Institution** | KG College of Arts and Science |
| **Semester / Year** | Semester III · 2026–2027 |

## Problem Statement
Standard textbook diagrams drastically distort planetary sizes, orbital distances, and year lengths. **Solar System Explorer** gives students and educators a fast, zero-dependency, interactive astronomy explorer built strictly with **HTML5, CSS3, 2D Canvas, and Vanilla ES6 JavaScript**—featuring true NASA orbital ratios, explicit scale comparisons, dynamic quizzes, guided tours, and a mobile-friendly vertical Space Journey.

## Features
- [x] **System View (CSS3 Orbits + 2D Canvas Starfield):** Sun + 8 planets animated via GPU-composited `@keyframes` & `transform: rotate()`, spectral twinkling stars, Milky Way dust band, Asteroid Belt, shooting stars, and live **FPS readout**.
- [x] **Accurate Orbital Ratios:** Exact NASA sidereal ratios (`Neptune = 164.77× Earth = 684.12× Mercury`), plus **Pause/Play**, **`0.5× / 1× / 10× / 100× / 500×`** speeds, **3D Tilt / Top-Down** toggle, and **Orbits / Labels / Moons** toggles.
- [x] **Compressed (`√AU`) vs Realistic AU Scale Toggle:** Dynamically repositions orbits and prints explicit `1 px ≈ X million km` readouts.
- [x] **Planet Detail Slide-Over Drawer:** **16 NASA data points per body**, Earth comparison bars, atmosphere bars, fun facts, inline weight/jump calculator, **ISRO/NASA/ESA/JAXA mission profiles**, **Print Fact Card** (`@media print`), visited tracking, and `< Prev` / `Next >`.
- [x] **Moons (Stretch Goal):** Earth’s Moon and Jupiter’s 4 Galilean moons (Io, Europa, Ganymede, Callisto).
- [x] **Compare Screen:** Select **2 to 4 bodies** side by side with proportional diameter circles (`1 px = X km`), linear vs `√AU` distance bar, and full metric matrix.
- [x] **Dynamic Dataset-Driven Quiz:** MCQs generated **100% from `js/planets.js`** + interactive **“Order the Planets”** mini-game + `localStorage` best score/streak/accuracy tracking.
- [x] **Gravity Lab, Mission Timeline & Facts (Stretch Goals):** Full 10-body “What if you landed on…?” weight & jump calculator with validation, agency-filterable mission timeline, and searchable/bookmarkable fact cards (`localStorage`).
- [x] **Guided Tour Mode:** Auto-advances Sun → Neptune with narration text, progress bar, Prev/Next/Stop.
- [x] **Mobile-First Vertical Journey (`≤ 768px`):** Auto-switches to a scrollable Sun-to-Neptune journey on small phones (`320px–375px`).
- [x] **Accessibility & Dual Theme:** Semantic HTML5 landmarks, skip link, `:focus-visible`, `prefers-reduced-motion`, keyboard navigation (`Tab`, `Enter`, `Esc`, `Space`, `←`/`→`, `O`, `L`, `1–4`), and **Deep Space / Day-Sky** theme toggle.

## Tech Stack
- **HTML5** (semantic landmarks, ARIA roles/live regions, `<canvas>`, `<noscript>`)
- **CSS3** (custom properties, Flexbox, Grid, `@keyframes`, `transform`, 3D perspective, dual themes, `@media print`, `prefers-reduced-motion`)
- **Vanilla JavaScript (ES6 Modules)** — DOM rendering, state, `localStorage`, Canvas animation loop
- **Zero Frameworks / Zero Unauthorized Libraries** — No React, no Bootstrap, no Tailwind, no jQuery, no Three.js, zero external CDN dependencies

## Screenshots
| Planet Details Preview | Planet Comparison Preview | Space Quiz Preview | Orbit Lab Preview |
| :---: | :---: | :---: | :---: |
| <img src="./assets/images/ui-planet-details.jpg" alt="Planet details UI concept preview showing Earth stats" width="220" loading="lazy" /> | <img src="./assets/images/ui-planet-comparison.jpg" alt="Planet comparison UI concept preview showing side-by-side globes" width="220" loading="lazy" /> | <img src="./assets/images/ui-space-quiz.jpg" alt="Space quiz UI concept preview showing multiple-choice card" width="220" loading="lazy" /> | <img src="./assets/images/ui-orbit-explorer.jpg" alt="Orbit explorer UI concept preview showing planetary orbits" width="220" loading="lazy" /> |

## Folder Structure
```text
solar-system-explorer/
├── index.html
├── css/
│   ├── style.css              # Design tokens, themes, orbits, components
│   └── responsive.css         # Media queries, reduced-motion & print styles
├── js/
│   ├── app.js                 # Entry point, routing, state, shortcuts, tour
│   ├── planets.js             # Single source of truth dataset (16+ points/body)
│   ├── storage.js             # Safe localStorage wrapper
│   ├── solar-canvas.js        # 2D Canvas cinematic camera, starfield, Asteroid Belt & FPS meter
│   ├── ui.js                  # Orrery, Journey, Detail Drawer & Lab renderers
│   ├── compare.js             # 2–4 body scale comparison module
│   └── quiz.js                # Dataset-driven MCQ + Order-the-Planets engine
├── assets/
│   ├── icons/favicon.svg      # Local SVG emblem/favicon
│   ├── fonts/README.md        # Offline system geometric stack documentation
│   ├── images/                # UI preview screenshots
│   └── textures/planets/      # Optimized local NASA/Solar System Scope maps (~815 KB)
├── data/
│   └── seed.json              # Synchronized JSON export of js/planets.js
├── docs/
│   ├── proposal.md            # Step 1 one-page proposal
│   ├── testing-report.md      # Orbital ratios, checklist & Viva Q&A
│   └── wireframes/            # Mobile (375px), Tablet (768px), Desktop (1440px) SVGs
├── .gitignore
├── netlify.toml
├── vercel.json
└── README.md
```

## How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/AMGURU2007/solar-system..git
   ```
2. Open the folder in **VS Code**.
3. Right-click `index.html` → **Open with Live Server** (or run any static HTTP server, e.g. `npx serve .` — required for ES6 modules).

## API Used
**None.** Zero external runtime APIs are called. All planetary data is bundled locally inside `js/planets.js` (and `data/seed.json`), and all textures live locally in `assets/textures/planets/`.

## Known Limitations
- All state (quiz high scores, visited planets, bookmarks, theme, preferences) persists per browser in `localStorage`—not synced across devices.
- In CSS **Realistic AU** mode, horizontal scrolling/zooming is required to inspect outer giants because true interplanetary space is vast.
- Live Netlify and Vercel URLs require connecting the repository inside the student’s own accounts.

## AI Tool Usage Declaration
- **Tool Used:** Antigravity AI coding assistant (Google DeepMind).
- **Parts Assisted:** Modular refactoring to strict zero-library HTML5/CSS3/Vanilla JS, optimizing NASA equirectangular texture sizes, drafting documentation (`proposal.md`, `testing-report.md`, SVG wireframes), and generating initial UI concept previews in `assets/images/`.
- **Student Review & Ownership:** All project requirements, NASA/ISRO/ESA factual checks, handbook compliance decisions, final testing, deployment, and viva explanations are reviewed and owned by **GURUPRASATH A M (`25BCS217`)**.

## Acknowledgements & Licences
- **Planetary Fact Sheet:** NASA Goddard Space Flight Center (public educational data).
- **Mission Data:** ISRO, NASA, ESA, and JAXA public mission pages.
- **Planet Textures:** Solar System Scope (`https://www.solarsystemscope.com/textures/`), licensed under **CC BY 4.0** (based on NASA elevation and imagery data).
- **Web Standards Reference:** MDN Web Docs.
