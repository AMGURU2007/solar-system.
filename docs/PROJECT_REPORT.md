# CAPSTONE PROJECT REPORT: SOLAR SYSTEM EXPLORER

| Field | Details |
| :--- | :--- |
| **Project Title** | Solar System Explorer |
| **Student Name** | GURUPRASATH A M |
| **Register Number** | 25BCS217 |
| **Trainer In-Charge** | Ms. Gowri |
| **Institution** | KG College of Arts and Science |
| **Academic Year** | 2026–2027 |
| **Semester** | III |
| **Category** | JavaScript Capstone Project |
| **Target Deployment** | Local (VS Code Live Server) & GitHub Pages (`solar-system-explorer`) |

---

## Chapter 1: Introduction

### 1.1 Background
Astronomy education has traditionally relied on static textbook diagrams that compress planetary sizes, orbital paths, and axial tilts into flat illustrations. While engaging, static media cannot convey the dynamic nature of rotation (day/night cycles), revolution (orbital years), retrograde spin, or the 3D spatial relationship between inner rocky worlds and outer gas/ice giants.

**Solar System Explorer** is a modern, browser-based, interactive 3D astronomy learning platform engineered with **HTML5, CSS3, Bootstrap 5, Vanilla ES6 JavaScript Modules, JSON, LocalStorage, and Three.js (WebGL)**. It runs directly in any modern web browser with **zero build tools**, **zero paid APIs**, and **zero external texture image dependencies**—making it fast, reliable, and effortless to deploy on GitHub Pages.

### 1.2 Objectives
1. Deliver a cinematic, responsive, deep-space user interface inspired by modern glassmorphism telemetry HUDs.
2. Render the **Sun and all 8 planets** in interactive 3D using **Three.js + OrbitControls** and **100% procedural HTML5 Canvas textures** (plus custom GLSL Fresnel atmospheric shaders).
3. Provide accurate **NASA Planetary Fact Sheet** telemetry in a structured JSON data layer (`data/planets.json`).
4. Offer multi-modal learning tools:
   - Fullscreen 3D Solar System Explorer with raycasting, camera fly-to, and slide-in Telemetry Drawer.
   - Planet Details Dashboard with interactive 3D viewport and Surface / Moon / Scale preview modes.
   - Side-by-side Planet Comparison with proportional bar charts and difference badges.
   - Dedicated Orbit Explorer lab illustrating rotation vs. revolution and axial tilt seasons.
   - Interactive Space Quiz engine with instant feedback, progress tracking, SVG score ring, and LocalStorage persistence.
   - Searchable, filterable, bookmarkable Space Facts gallery and Record Breakers strip.

### 1.3 Scope
The project focuses on the central Solar System (the Sun, Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune), major illustrative moons (Moon, Io, Europa, Titan, Triton), and the Main Asteroid Belt. Visual distances and radii are artistically scaled for screen comprehension while all displayed telemetry numbers reflect accurate astronomical measurements.

---

## Chapter 2: Literature Survey & Existing System Analysis

| Feature | Traditional Textbooks | Static Astronomy Websites | Commercial VR/3D Apps | **Solar System Explorer** |
| :--- | :---: | :---: | :---: | :---: |
| Interactive 3D WebGL Orbiting | No | Rare | Yes | **Yes** |
| Zero-CORS Offline Procedural Textures | N/A | No (external CDN images) | Partial | **Yes (100% procedural)** |
| Rotation vs. Revolution Visual Lab | Static diagram | Rarely interactive | Separate module | **Yes (integrated)** |
| Side-by-Side Metric Diff Badges | Manual calculation | Plain tables | Rare | **Yes (auto-computed)** |
| Built-in MCQ Quiz + LocalStorage | Printed questions | Usually external | Rare | **Yes (18 MCQs + stats)** |
| Zero Build Step / Free Hosting | N/A | Yes | No | **Yes (GitHub Pages)** |

---

## Chapter 3: System Requirements Specification

### 3.1 Software Requirements
- **Browser:** Chrome 110+, Edge 110+, Firefox 110+, or Safari 16+ with WebGL & ES Module Import Map support.
- **Editor / Local Server:** Visual Studio Code with Live Server extension (recommended for `fetch()` over HTTP).
- **Version Control & Hosting:** Git & GitHub Pages (`solar-system-explorer`).
- **CDN Dependencies:** Bootstrap 5.3.3 CSS, Google Fonts (`Space Grotesk` & `Inter`), Three.js `0.170.0` via jsDelivr Import Map.

### 3.2 Hardware Requirements
- **Processor:** Dual-core CPU or better (any standard student laptop or modern smartphone).
- **Memory:** 4 GB RAM minimum (8 GB recommended).
- **Graphics:** Integrated GPU supporting WebGL 1.0/2.0.
- **Display:** Responsive from 360px mobile screens up to 4K desktop displays.

### 3.3 Functional Requirements
- **FR1 — Landing Hero:** Animated starfield, sweeping elliptical orbit arcs, partial glowing top-right Sun, clickable floating planets, and CTA navigation.
- **FR2 — 3D Explorer HUD:** Fullscreen WebGL canvas with raycast selection, smooth camera tracking, `Looking at:` live indicator, floating dock pills, zoom/reset/play/pause/speed controls, and toggleable orbits/labels/asteroid belt/atmosphere.
- **FR3 — Telemetry Drawer:** Right-hand glassmorphic panel displaying category badge, physical properties, orbital data, quick insight, prev/next arrows, and deep links to Details & Compare.
- **FR4 — Planet Details Dashboard:** Two-column card with interactive close-up 3D viewport, 3 mode thumbnails (`Surface`, `Moons`/`Corona`, `Scale vs Earth`), key stats icon grid, description, atmosphere composition bars, and NASA highlights.
- **FR5 — Planet Comparison:** Dropdown selectors, swap action, quick presets, procedural sphere preview cards, horizontal comparison bar charts, and difference-badged telemetry table.
- **FR6 — Orbit Explorer:** Combined / Rotation / Revolution interactive simulation with speed slider, axial tilt toggle, trail toggle, season markers, and live day/rotation/revolution counters.
- **FR7 — Space Quiz Engine:** Configurable quiz length (`6 / 10 / 18`), shuffled MCQs, keyboard shortcuts (`1–4`, `Enter`), instant color-coded feedback, explanations, animated SVG score ring, answer review, and persistent best score.
- **FR8 — Space Facts & Persistence:** Record breakers strip, live search, category pills, bookmarkable cards stored in `localStorage`, and project credits card.

### 3.4 Non-Functional Requirements
- **Performance:** Pixel ratio capped at `Math.min(window.devicePixelRatio, 2)`; off-screen animation loops (`requestAnimationFrame`) automatically pause when switching views or hiding the browser tab.
- **Reliability:** Zero broken image URLs thanks to deterministic procedural HTML5 Canvas textures; graceful HTTP error banner if opened over `file://`.
- **Accessibility & UX:** Keyboard navigation shortcuts, visible focus outlines, `aria-label` attributes, semantic HTML5 sections, and `prefers-reduced-motion` consideration.

---

## Chapter 4: System Design & Architecture

### 4.1 Modular Architecture

```text
solar-system-explorer/
├── index.html            # SPA shell, Import Map, Bootstrap 5, all 7 view sections
├── css/
│   ├── style.css         # Deep-space tokens, glassmorphism, HUD, subpage layouts
│   └── responsive.css    # Mobile/tablet/desktop breakpoints
├── js/
│   ├── main.js           # SPA router, lifecycle pausing, HUD & global events
│   ├── textures.js       # Procedural Canvas textures, GLSL Fresnel shader, 2D sphere helper
│   ├── solar-system.js   # HeroSceneController, SolarSystem3D, PlanetDetailViewport
│   ├── planets.js        # JSON loader, Telemetry Drawer, Details Dashboard, Space Facts
│   ├── comparison.js     # Comparison cards, bar charts, difference badges
│   ├── orbit-explorer.js # Rotation vs. Revolution & Seasons interactive canvas lab
│   ├── quiz.js           # MCQ engine, feedback, SVG score ring, review list
│   └── storage.js        # LocalStorage wrapper (best score, prefs, bookmarks, last planet)
├── data/
│   ├── planets.json      # NASA-accurate data for Sun + 8 planets + 12 extra facts
│   └── quiz.json         # 18 astronomy MCQs with explanations & difficulty tiers
├── docs/
│   └── PROJECT_REPORT.md # Capstone Report
└── README.md             # Setup & GitHub Pages Deployment Guide
```

### 4.2 Data Flow Diagram (Textual)
1. On application boot, `main.js` calls `loadSolarData()` (`fetch('./data/planets.json')`) and `quiz.init()` (`fetch('./data/quiz.json')`).
2. `storage.js` hydrates persisted user preferences (`showOrbits`, `showLabels`, `showBelt`, `showAtmosphere`, `simSpeed`), `lastVisitedPlanet`, `bookmarkedFacts`, and `bestQuizScore`.
3. `textures.js` generates and caches seamless tileable procedural textures on demand (`Map` cache) so Earth, Jupiter, Saturn rings, Mars craters, and solar plasma are synthesized once and reused across the 3D Explorer, Details Viewport, Comparison Cards, Orbit Explorer, and Landing Hero.
4. `main.js` routes between views using a single `switchView(viewName)` controller that **stops all inactive `requestAnimationFrame` loops** before activating the target view.

---

## Chapter 5: Implementation Highlights

### 5.1 Zero-CORS Procedural Textures & Fresnel Shaders (`js/textures.js`)
Using a deterministic **Mulberry32 PRNG** and horizontally tileable **Fractal Brownian Motion (fBM)** value noise, every planetary texture wraps seamlessly around a Three.js `SphereGeometry` with zero visible vertical seam:
- **Sun:** Domain-warped plasma granulation + sunspot masks + additive glow sprite + Fresnel corona halo.
- **Earth:** Biomes by elevation/latitude/moisture (deep ocean, shallow coast, forests, deserts, mountains, polar ice caps), separate drifting semi-transparent cloud sphere, and a custom GLSL blue **Fresnel atmospheric scattering shader**.
- **Saturn & Uranus:** Custom radial UV remapping onto `RingGeometry` so concentric bands—including Saturn's **Cassini Division** and **Encke Gap**—render cleanly around the planet.
- **2D Reuse:** `drawShadedPlanet2D()` paints day/night-shaded planets directly from the cached procedural texture canvases for the Landing Hero, Comparison cards, Orbit Lab, and Detail thumbnails.

### 5.2 Three.js 3D Explorer & Camera Tracking (`js/solar-system.js`)
- `ACESFilmicToneMapping` delivers crisp highlights against the `#020510` space background.
- An `InstancedMesh` efficiently renders **900 varied asteroids** between Mars and Jupiter in a single GPU draw call.
- `Raycaster` enables hover cursors and click-to-focus on every planet (with slightly enlarged invisible hitboxes on small inner worlds like Mercury and Mars for smooth UX on desktop and touchscreens).
- Camera fly-to smoothly interpolates both `camera.position` and `controls.target` while tracking orbiting planets in real time, and cancels immediately when the user drags manually.

### 5.3 Orbit Explorer Lab (`js/orbit-explorer.js`)
Helps students visually distinguish:
- **Rotation (Spin → Day):** Close-up planet illuminated from the left with axial tilt pole indicator, equator ellipse, and prograde vs. retrograde spin label (highlighting Venus at `177.4°` retrograde and Uranus rolling at `97.8°`).
- **Revolution (Orbit → Year):** Top-down elliptical orbit with Sun focus offset, radius vector line, fading orbital trail, solstice/equinox markers, and live synchronized counters.

### 5.4 Quiz Engine & LocalStorage (`js/quiz.js` & `js/storage.js`)
Implements Fisher-Yates shuffling over 18 astronomy questions, instant visual correctness feedback, rich educational explanations, keyboard shortcut support (`1–4`, `Enter`), an animated SVG circular score ring, astronaut rank titles, full post-quiz review, and resilient LocalStorage persistence wrapped in `try/catch`.

---

## Chapter 6: Testing & Validation (Test Cases)

| Test ID | Module | Test Scenario | Expected Result | Status |
| :--- | :--- | :--- | :--- | :---: |
| TC-01 | Boot / Data | Open app via HTTP Live Server | `planets.json` & `quiz.json` load cleanly; Hero displays | Pass |
| TC-02 | Landing Hero | Hover & click floating planet on arc | Tooltip displays planet name; clicking opens 3D Explorer focused on it | Pass |
| TC-03 | 3D Explorer | Drag, scroll zoom, right-drag pan | Smooth damped `OrbitControls` navigation | Pass |
| TC-04 | Raycasting | Click small planet (Mercury / Mars) | Camera flies smoothly to planet; right-hand Telemetry Drawer opens | Pass |
| TC-05 | HUD Controls | Click `+`, `-`, `Reset`, `Play/Pause`, `Speed` | Camera zooms/resets; orbits pause/resume; speed cycles `0.5×→1×→2×→4×` | Pass |
| TC-06 | More Menu | Toggle Orbit Paths / Labels / Belt / Atmosphere | Scene updates immediately; preference persists across reload | Pass |
| TC-07 | Planet Details | Switch `Surface` / `Moons` / `Scale vs Earth` | 3D viewport mode, badge, and caption update; thumbnail highlights | Pass |
| TC-08 | Comparison | Select `Jupiter` vs `Saturn`, click `Swap` | Cards, canvas spheres, bar charts, and diff badges swap accurately | Pass |
| TC-09 | Orbit Lab | Select `Venus`, switch to `Rotation (Day)` | Shows `177.36°` tilt & retrograde East → West indicator | Pass |
| TC-10 | Space Quiz | Complete 10-question quiz with keyboard `1–4` | Feedback displays, score ring animates, best score saves in LocalStorage | Pass |
| TC-11 | Space Facts | Search `"methane"`, bookmark card, filter `Bookmarked` | Filtered facts appear; bookmark survives page reload | Pass |
| TC-12 | Responsive | Resize viewport to mobile (`375px` width) | Telemetry drawer becomes bottom sheet; dock scrolls cleanly; zero overflow | Pass |
| TC-13 | Performance | Switch from 3D Explorer to Space Quiz | Off-screen WebGL `requestAnimationFrame` pauses cleanly | Pass |
| TC-14 | Error Handling | Simulate missing JSON / `file://` fetch error | Friendly error banner explains launching via Live Server | Pass |

---

## Chapter 7: Conclusion & Future Enhancements

### 7.1 Conclusion
**Solar System Explorer** achieves all academic and technical goals for the Semester III JavaScript Capstone Project. By uniting modular ES6 architecture, procedural Canvas/GLSL rendering, accurate NASA data, LocalStorage state persistence, and a cinematic glassmorphism interface, it transforms abstract astronomy facts into an intuitive, memorable 3D web experience—deployable for free with zero build pipeline.

### 7.2 Future Enhancements
1. Add **dwarf planets** (Pluto, Ceres, Eris) and major **comet trajectories** (Halley's Comet).
2. Integrate optional Web Audio ambient space soundscape and UI click cues (muted by default).
3. Add **live spacecraft mission markers** (Voyager 1, James Webb Space Telescope, Perseverance) using static/API ephemeris snapshots.
4. Provide an interactive **gravity weight calculator** inside Planet Details ("What would you weigh on Mars/Jupiter?").
5. Add multi-language accessibility support (English / Tamil toggle).

---

## Chapter 8: Viva Voce Questions & Answers

**Q1. Why did you generate procedural HTML5 Canvas textures instead of downloading NASA `.jpg` textures from URLs?**
*Answer:* External image URLs frequently break, trigger CORS errors in WebGL (`tainted canvas`), or fail offline during demos. Generating textures procedurally using seeded fractal noise (`fBM`) and Canvas 2D makes the application **100% self-contained, zero-CORS, instant-loading, and offline-capable**.

**Q2. How do you ensure Three.js ES modules work without Webpack or Vite?**
*Answer:* I used a native browser **`<script type="importmap">`** in `index.html` pointing `"three"` and `"three/addons/"` to the reliable `jsDelivr` CDN (`three@0.170.0`). This enables standard `import * as THREE from 'three'` syntax directly on VS Code Live Server and GitHub Pages with zero build step.

**Q3. How does clicking a planet in 3D space work?**
*Answer:* On pointer click, the 2D screen coordinates are normalized to NDC (`[-1, 1]`) and projected through the perspective camera using **`THREE.Raycaster`**. It intersects the planet meshes (plus slightly enlarged invisible hitboxes on small inner planets like Mercury) and invokes `focusPlanet(id)` to fly the camera smoothly and open the Telemetry Drawer.

**Q4. How is performance preserved on low-end laptops and mobile devices?**
*Answer:* Three techniques are used: (1) capping WebGL pixel ratio with `Math.min(window.devicePixelRatio, 2)`, (2) rendering all 900 asteroids in a single GPU draw call using **`THREE.InstancedMesh`**, and (3) **pausing off-screen `requestAnimationFrame` loops** whenever the user switches views or hides the browser tab (`visibilitychange`).

**Q5. How is the Fresnel blue atmospheric glow around Earth implemented?**
*Answer:* Using a custom **`THREE.ShaderMaterial`** that computes the dot product between the surface normal and view direction in view space (`pow(1.0 - max(0.0, dot(vNormal, viewDir)), power)`). With `AdditiveBlending`, the edges of the sphere softly glow electric blue while the center remains transparent.

**Q6. What is the difference between rotation and revolution shown in the Orbit Explorer?**
*Answer:* **Rotation** is a planet spinning around its own internal axis, producing the day/night cycle (Earth: `23h 56m`). **Revolution** is a planet traveling along its elliptical orbit around the Sun, producing a year (Earth: `365.25 days`). Axial tilt (`23.44°`) during revolution is what creates Earth's four seasons.

**Q7. Why does your project require VS Code Live Server instead of double-clicking `index.html`?**
*Answer:* Modern browsers block ES Module imports and `fetch('./data/planets.json')` requests over the `file://` protocol due to CORS security policies. Live Server serves the project over `http://localhost`, matching real production behavior on GitHub Pages.

**Q8. How does LocalStorage handle quiz scores and bookmarks safely?**
*Answer:* `js/storage.js` wraps all reads and writes in `try/catch` blocks under a single versioned key (`solar_system_explorer_v1`), falling back cleanly to default state if storage is disabled, corrupted, or in restricted private browsing mode.

**Q9. How does Saturn's ring texture wrap concentrically instead of stretching linearly?**
*Answer:* Three.js's default `RingGeometry` generates planar UVs. In `createPlanetaryRingMesh()`, I iterate over every vertex position, calculate its radial distance from the center, and remap `u = (radius - innerRadius) / (outerRadius - innerRadius)`. This renders the C ring, B ring, Cassini Division, A ring, and Encke Gap concentrically.

**Q10. What happens if two planets are compared when their values span orders of magnitude (e.g., Earth vs. Sun)?**
*Answer:* The `comparison.js` module uses a **logarithmic scale** explicitly labeled for the Mass bar chart (`Earth masses, log scale`) so smaller rocky planets remain visibly comparable instead of collapsing to 0px, while exact raw numbers remain clearly shown in both the bar labels and the tabular telemetry comparison.
