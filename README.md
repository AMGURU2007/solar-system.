# Solar System Explorer

An interactive, cinematic **3D Solar System Explorer** web application built with **HTML5, CSS3, Bootstrap 5, Vanilla ES6 JavaScript Modules, JSON, LocalStorage, and Three.js (WebGL)** — engineered as a Semester III JavaScript Capstone Project with **zero build step**, **zero paid APIs**, and **100% offline-safe visuals**.

> **Live Deployment Target:** `https://AMGURU2007.github.io/solar-system-explorer/`

---

## Project Metadata

| Field | Details |
| :--- | :--- |
| **Project Title** | Solar System Explorer |
| **Student Name** | GURUPRASATH A M |
| **Register Number** | 25BCS217 |
| **Trainer In-Charge** | Ms. Gowri |
| **Institution** | KG College of Arts and Science |
| **Academic Year** | 2026–2027 \| **Semester:** III |
| **Category** | JavaScript Capstone Project |

---

## All 8 Interactive Screens

1. **Home / Landing Page:** Deep-space starfield, partial blazing Sun top-right, sweeping elliptical orbit arcs, clickable floating planets with pointer labels, centered title with electric cyan underline, `Explore Solar System` + `Take Space Quiz` CTAs, and academic metadata bar.
2. **Interactive 3D Solar System:** Fullscreen Three.js + `OrbitControls` scene, 900-rock `InstancedMesh` Asteroid Belt, orbiting moons, raycast selection with **cyan targeting reticle**, top-center `Looking at: [Planet]` pill, right-hand **Telemetry Drawer** (with planet preview thumbnail), bottom-left **Revolution Speed slider + Play/Pause + Illustrative/Scientific Scale toggle**, bottom-center quick-nav dock, and bottom-right **Zoom / Reset Camera / Fullscreen** stack.
3. **Planet Details Dashboard:** Dynamic planet switcher, interactive close-up 3D viewport with **Surface / Moons / Scale vs Earth** preview thumbnails, 2×4 key stats grid, atmosphere composition bars, and NASA highlights.
4. **Planet Comparison:** Dual dropdown selectors, `Swap` button, quick presets, approved planet globe visuals with dashed relative-size ring guide, true physical diameter ratio summary, horizontal comparison bar charts, and difference-badged telemetry table.
5. **Orbit Explorer Lab:** Dedicated interactive visual comparing **Rotation (Day/Night)** vs. **Revolution (Year)**, axial tilts, solstice/equinox markers, orbit trails, speed slider, and live synchronized telemetry counters.
6. **Space Quiz:** 18 NASA-verified MCQs (defaulting to 10 randomized questions), progress bar, keyboard shortcuts (`1–4`, `Enter`), instant emerald/crimson feedback with explanations, animated SVG score ring, answer review, and LocalStorage best score persistence.
7. **Space Facts:** Categorized cards, live search, Record Breakers highlight strip, LocalStorage bookmarks, and a **`Random Space Fact`** spotlight button.
8. **About Project:** Complete student/academic metadata, project objectives, tech stack badges, 8-screen modular architecture breakdown, NASA data credits, and deployment links.

---

## Folder Structure

```text
solar-system-explorer/
├── index.html
├── PROJECT_SPEC.md
├── TODO.md
├── README.md
├── assets/
│   ├── images/            # Approved UI panel mockups (Details, Compare, Orbit, Quiz)
│   └── textures/          # Approved globe visuals (sun.jpg – uranus.jpg; Neptune uses procedural fallback)
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js            # 8-screen SPA router, HUD wiring & lifecycle pausing
│   ├── textures.js        # Procedural HTML5 Canvas maps, Fresnel GLSL shader & Neptune fallback
│   ├── solar-system.js    # HeroSceneController, SolarSystem3D, scale toggle & PlanetDetailViewport
│   ├── planets.js         # Telemetry Drawer, Planet Details, Space Facts & Random Fact button
│   ├── comparison.js      # Side-by-side globe cards, diameter ratio ring, bar charts & diff badges
│   ├── orbit-explorer.js  # Rotation vs. Revolution & Seasons interactive module
│   ├── quiz.js            # MCQ engine, instant feedback, SVG score ring & LocalStorage stats
│   └── storage.js         # LocalStorage wrapper (quiz score, last planet, scaleMode, bookmarks)
├── data/
│   ├── planets.json       # NASA-accurate dataset for Sun + 8 planets + 12 extra facts
│   └── quiz.json          # 18 astronomy MCQs (4 options, answer index, explanation)
└── docs/
    └── PROJECT_REPORT.md  # Complete 8-chapter Capstone Report + Test Cases + Viva Q&A
```

> **Note on Neptune Asset:** Approved globe renders (`assets/textures/*.jpg`) are included for Sun, Mercury, Venus, Earth, Mars, Jupiter, Saturn, and Uranus. Neptune hit the image-generation quota limit (`HTTP 429`), so it uses our seamless offline procedural deep-cobalt methane Canvas/WebGL render in `js/textures.js` with zero broken image links.

---

## Running Locally (VS Code Live Server)

Because the app uses **ES6 Modules** and `fetch()` for JSON data files, serve it over HTTP rather than double-clicking `index.html`:

1. Open the `solar-system-explorer` folder in **VS Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Right-click `index.html` and choose **Open with Live Server**.
4. Open `http://127.0.0.1:5500/index.html`.

---

## GitHub Pages Deployment

1. Push the repository to GitHub (`solar-system-explorer`, branch `main`).
2. Open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch** → Branch: `main`, Folder: `/ (root)` → **Save**.
4. Your live app will be available at `https://AMGURU2007.github.io/solar-system-explorer/`.

---

## Credits

- **Student:** GURUPRASATH A M (`25BCS217`)
- **Trainer In-Charge:** Ms. Gowri
- **Institution:** KG College of Arts and Science (2026–2027, Semester III)
- **Data Reference:** NASA Planetary Fact Sheet (public educational reference)
- **Full Documentation:** [`docs/PROJECT_REPORT.md`](./docs/PROJECT_REPORT.md)
