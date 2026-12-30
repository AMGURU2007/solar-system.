# Project Proposal — Solar System Explorer

> **Web Development Handbook · Step 1 Proposal**
> **Student:** GURUPRASATH A M (`25BCS217`) · **Trainer In-Charge:** Ms. Gowri
> **Institution:** KG College of Arts and Science · **Academic Year:** 2026–2027 (Semester III)

## 1. Problem Statement
Textbook diagrams distort the true sizes, distances, and orbital speeds of the planets—leaving students with inaccurate mental models of our Solar System. **Solar System Explorer** solves this by providing a fast, offline-ready, interactive astronomy web application where students can animate real orbital ratios, compare worlds to true scale, test their knowledge dynamically, and explore missions by ISRO, NASA, ESA, and JAXA.

## 2. Target Users
- B.Sc. Computer Science / IT students and high-school learners exploring planetary science.
- Educators demonstrating scale compromises, orbital speeds, and gravity differences live in class.

## 3. Scoped Features
### Must-Have (Core Scope)
1. **System View:** Sun + 8 planets animated with pure CSS `@keyframes`/`transform`, NASA sidereal ratios, axial rotation, orbiting moons, and a 2D Canvas starfield + Asteroid Belt.
2. **Speed, Pause & Scale Toggles:** Pause/Play, `0.5× / 1× / 10× / 100× / 500×` speeds, Compressed (`√AU`) vs Realistic AU orbital spacing, 3D Tilt vs Top-Down.
3. **Planet Detail Drawer:** 16 NASA data points per body, Earth comparison bars, atmosphere breakdown, fun facts, and mission profiles.
4. **Compare Screen:** Select 2–4 bodies side by side with proportional diameter circles (`1 px = X km`), linear vs `√AU` distance bar, and full metric matrix.
5. **Dynamic Dataset-Driven Quiz:** MCQs + “Order the Planets” mini-game generated 100% from `js/planets.js`, with `localStorage` score tracking.
6. **Guided Tour Mode:** Auto-advances Sun → Neptune with narration text, progress bar, and manual Prev/Next/Stop.
7. **Mobile-First Vertical Journey:** Automatically renders a vertical scrollable Space Journey on small screens (`≤ 768px`, clean at `320px–375px`).
8. **Keyboard Navigation & Accessibility:** `Tab`/`Enter`/`Esc`/`Space`/`←`/`→`, `:focus-visible`, ARIA landmarks, `prefers-reduced-motion`, Day-Sky theme.

### Good-to-Have (Stretch Goals — Implemented)
- Earth’s Moon + Jupiter’s 4 Galilean moons (Io, Europa, Ganymede, Callisto).
- “What if you landed on…?” weight & vertical jump height calculator.
- Filterable ISRO/NASA/ESA/JAXA Mission Timeline.
- Searchable & bookmarkable Space Fact cards (`localStorage`).
- Printable Planet Fact Card (`@media print`).
- Live `requestAnimationFrame` FPS meter readout.

### Out-of-Scope
- Server-side backend, databases, user login accounts, or paid APIs.
- Third-party JS/CSS frameworks (React, Bootstrap, jQuery, Three.js) to remain 100% handbook-compliant.

## 4. Screens & Routes
1. **System View (`system`):** Interactive CSS/Canvas orrery (or Vertical Journey on phones).
2. **Compare (`compare`):** 2–4 body scale visualizer, distance ruler, and data matrix.
3. **Quiz (`quiz`):** Dataset-generated MCQ engine + Order-the-Planets mini-game.
4. **Lab & Facts (`lab`):** Gravity/jump calculator, mission timeline, searchable fact cards.
5. **About (`about`):** Academic metadata, engineering highlights, shortcuts, data credits.
6. **Planet Detail Drawer:** Slide-over panel accessible from every screen.

## 5. Data Model (`js/planets.js` & `data/seed.json`)
Each celestial body object holds 16+ fields: `id`, `order`, `isPlanet`, `name`, `type`, `diameterKm`, `massKg`, `earthMassRatio`, `distanceKm`, `distanceAU`, `orbitalPeriodDays`, `orbitalVelocityKms`, `dayLengthHours`, `rotationDirection`, `axialTiltDeg`, `moonsCount`, `notableMoons`, `gravity`, `meanTempC`, `densityGcm3`, `escapeVelocityKms`, `discovery`, `atmosphere[]`, `overview`, `narration`, `facts[]`, `missions[]`, and local `texture` path with CSS gradient fallback.

Client state stored in `localStorage` under `solar-system-explorer-v2`: `prefs`, `visitedIds`, `bookmarks`, `compareIds`, `quizStats`.

## 6. External API Used
**None.** All planetary metrics are bundled locally in `js/planets.js` (mirrored to `data/seed.json`), sourced from the public **NASA Planetary Fact Sheet**. All planet textures are stored locally in `assets/textures/planets/` (~815 KB total).

## 7. Task Split (Individual Project)
- **GURUPRASATH A M (`25BCS217`):** Architecture, HTML5 semantics, CSS3 animations & responsive layout, 2D Canvas starfield/asteroid belt, dataset curation, Compare/Quiz/Lab modules, documentation, testing, and deployment.

## 8. Risks & Mitigations
| Risk | Mitigation |
| :--- | :--- |
| True scale makes inner planets invisible | Dual `Compressed (√AU)` and `Realistic AU` modes + explicit `1 px = X km` labels |
| Orbit map unusable on 375px phones | Auto-switches to vertical scrollable **Journey View** at `≤ 768px` |
| Texture file fails to load offline | Inline CSS `radial-gradient` fallback renders cleanly behind every planet sphere |
| Heavy animations hurt laptop/mobile FPS | GPU-composited `transform` only, DPR capped at `2`, `prefers-reduced-motion` support |
