# Testing Report & Viva Q&A — Solar System Explorer

## 1. NASA Sidereal Orbital Period Verification
Formula implemented in `js/planets.js`:
```js
durationSeconds = (orbitalPeriodDays / 365.25) * 16 / speed;
```

| Planet | NASA Orbital Period (days) | Ratio vs Earth | Ratio vs Mercury | Duration at `1×` | Duration at `100×` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Mercury | 87.97 | 0.24× | 1.00× | 3.85 s | 0.04 s |
| Venus | 224.70 | 0.62× | 2.55× | 9.84 s | 0.10 s |
| Earth | 365.25 | 1.00× | 4.15× | 16.00 s | 0.16 s |
| Mars | 686.98 | 1.88× | 7.81× | 30.09 s | 0.30 s |
| Jupiter | 4,332.59 | 11.86× | 49.25× | 189.79 s | 1.90 s |
| Saturn | 10,759.22 | 29.46× | 122.31× | 471.30 s | 4.71 s |
| Uranus | 30,688.50 | 84.02× | 348.85× | 1,344.27 s | 13.44 s |
| Neptune | 60,182.00 | **164.77×** | **684.12×** | 2,636.28 s | 26.36 s |

> **Note on Handbook p.44 wording:** The handbook mentions `~165×` as a quick mental reference. Astronomically, **164.8×** is **Neptune ÷ Earth** (164.8 Earth years per Neptune orbit), while **Neptune ÷ Mercury** is **684.1×** (because Mercury's year is only 88 days). Both real NASA ratios are preserved identically here!

## 2. Handbook Final Checklist (Manual Steps Noted Honestly)
- [x] Zero unauthorized JS/CSS libraries (no React, Bootstrap, jQuery, Three.js).
- [x] Standard folder structure (`css/style.css`, `css/responsive.css`, `js/app.js`, `js/storage.js`, `js/ui.js`, `js/planets.js`, `assets/{icons,fonts,images,textures}`, `data/seed.json`, `netlify.toml`, `vercel.json`).
- [x] Lowercase hyphenated filenames & relative paths only (`./css/...`, `./js/...`, `./assets/...`).
- [x] Mobile-first vertical scrollable **Journey View** at `≤ 768px` (`320px–375px` usable!).
- [x] Dynamic dataset-driven Quiz + “Order the Planets” mini-game + `localStorage` persistence.
- [x] Compare up to 4 bodies with explicit `1 px = X km` scale & linear vs `√AU` distance bar.
- [x] Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), skip link, SVG favicon, meta tags, `:focus-visible`, `prefers-reduced-motion`, `<noscript>`, Day-Sky theme.
- [ ] **External/Manual:** Validate HTML at `https://validator.w3.org` and CSS at `https://jigsaw.w3.org/css-validator/`.
- [ ] **External/Manual:** Run Chrome Lighthouse on deployed HTTPS URLs (target `≥ 90` Accessibility, `≥ 80` Performance).
- [ ] **External/Manual:** Connect repo to **Netlify** (primary) & **Vercel** (backup), invite Ms. Gowri as collaborator.
- [ ] **External/Manual:** Export 10-slide Presentation PDF & upload demo video publicly.

## 3. Viva Questions & Model Answers (Handbook p.44)

**Q1. Why is animating `transform: rotate()` better than animating `left`/`top`?**
> Animating `left` or `top` forces the browser to recalculate **Layout (reflow)** and **Paint** on every frame on the main CPU thread. Animating `transform: rotate()` runs exclusively on the **GPU compositor layer**, skipping layout and repaint—giving smooth 60 FPS with minimal CPU usage.

**Q2. How did you scale real distances, and what does your scale compromise hide?**
> In **Compressed mode**, orbital radii follow a square-root curve (`r = min + (√AU / √30.047) × (max − min)`), keeping Mercury through Neptune visible together. That compromise hides the vast emptiness between Jupiter, Saturn, Uranus, and Neptune. Toggling **Realistic AU mode** switches to linear scaling (`r ∝ AU`) and reveals how cramped the four inner rocky planets actually are compared to the outer giants!

**Q3. Which CSS property controls orbit speed, and how does the speed toggle change it?**
> The CSS custom property `--orbit-dur` feeds `animation: orbit-spin var(--orbit-dur) linear infinite;`. When the user clicks **Speed** (`0.5×`, `1×`, `10×`, `100×`, `500×`), JavaScript recomputes `duration = (orbitalPeriodDays / 365.25) * 16 / speed` and updates `--orbit-dur` inline. **Pause/Play** toggles `animation-play-state: paused | running` via `--play-state`.
