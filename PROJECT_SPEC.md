# PROJECT SPECIFICATION: SOLAR SYSTEM EXPLORER

## 1. Student & Academic Metadata
- **Project Title:** Solar System Explorer
- **Student Name:** GURUPRASATH A M
- **Register Number:** 25BCS217
- **Trainer In-Charge:** Ms. Gowri
- **Institution:** KG College of Arts and Science
- **Academic Year:** 2026–2027
- **Semester:** III
- **Category:** JavaScript Capstone Project

## 2. Strict Technical Rules
1. **Frontend-Only Stack:** Use ONLY **HTML5, CSS3, Vanilla JavaScript (ES6 Modules), Three.js (via CDN), Bootstrap 5 (via CDN), JSON, and LocalStorage**.
2. **Forbidden Technologies:** Do **NOT** use Python, Flask, Django, Node.js servers, databases, or paid APIs.
3. **Offline-Safe Visuals:** Approved generated globe renders reside locally in `assets/textures/` (Sun through Uranus) with seamless procedural HTML5 `<canvas>` textures in `js/textures.js` powering Three.js spheres and Neptune's offline fallback. Never use external image URLs that can break or trigger CORS errors.
4. **Performance:** Cap WebGL pixel ratio at `Math.min(window.devicePixelRatio, 2)` and pause the 3D render loop when the user navigates away from the 3D Explorer screen.

## 3. UI & Design System (Locked to Approved References)
- **Background:** Deep space navy-black (`#030612`) with subtle starfield.
- **Glassmorphism Panels:** `rgba(10, 18, 38, 0.75)` with `backdrop-filter: blur(14px)` and `1px solid rgba(56, 189, 248, 0.3)` borders.
- **Accents:** Electric Cyan (`#38BDF8`) for active navigation, buttons, and highlights; Solar Amber (`#F59E0B`) for Sun and Gas Giant accents; Emerald (`#10B981`) for correct quiz answers.
- **Typography:** `Space Grotesk` (headings, uppercase tracked labels) + `Inter` (body, telemetry tables).
- **8 Screens:** Home / Landing, 3D Explorer, Planet Details, Planet Comparison, Orbit Explorer, Space Quiz, Space Facts, About Project.
