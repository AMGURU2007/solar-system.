/**
 * DOM Rendering Layer — Pure CSS3 Orrery, Mobile Vertical Journey,
 * Planet Detail Drawer, Gravity Calculator, Mission Timeline, and Fact Cards.
 */

import {
  CELESTIAL_BODIES,
  EARTH,
  calcLandingStats,
  getBodyById,
  getCompressedOrbitPx,
  getOrbitDurationSeconds,
  getOrderedPlanets,
  getRealisticOrbitPx
} from './planets.js';
import { getBookmarks, getVisitedIds, toggleBookmark } from './storage.js';

/**
 * Renders a photorealistic CSS 3D globe using optimized local equirectangular
 * NASA textures with seamless fallback gradients (zero WebGL required).
 */
export function renderGlobeHtml(body, sizePx, { spin = true, showRings = true, extraClass = '' } = {}) {
  const isSun = body.id === 'sun';
  const ringMarkup =
    showRings && body.hasRings
      ? body.ringTexture
        ? `<img class="saturn-ring-disc" src="${body.ringTexture}" alt="" aria-hidden="true" loading="lazy" />`
        : `<span class="uranus-ring" aria-hidden="true"></span>`
      : '';
  const cloudMarkup = body.cloudsTexture
    ? `<span class="planet-clouds ${spin ? 'is-spinning' : ''}" style="background-image:url('${body.cloudsTexture}')"></span>`
    : '';
  const style = [
    `width:${sizePx}px`,
    `height:${sizePx}px`,
    `--fallback:${body.fallbackGradient}`,
    `--glow:${body.glowColour}`
  ].join(';');

  return `
    <span class="globe-wrap ${isSun ? 'is-sun' : ''} ${body.faintRing ? 'is-uranus' : ''} ${extraClass}" style="${style}">
      ${ringMarkup}
      <span class="planet-sphere ${isSun ? 'sun-sphere' : ''} ${spin ? 'is-spinning' : ''} ${body.rotationDirection === 'retrograde' ? 'is-retro' : ''}"
            style="background-image:url('${body.texture}'), ${body.fallbackGradient}">
        ${cloudMarkup}
        ${isSun ? '' : '<span class="planet-terminator" aria-hidden="true"></span>'}
      </span>
    </span>
  `;
}

/**
 * Renders the pure-CSS GPU-composited Solar System Orrery.
 */
export function renderSystemOrrery(stageEl, state, handlers) {
  const planets = getOrderedPlanets();
  const baseMax = Math.min(window.innerWidth, window.innerHeight - 170) * 0.44;
  const compressedMax = Math.max(200, Math.min(370, baseMax));
  const realisticMax = 1120;
  const maxR = state.scaleMode === 'realistic' ? realisticMax : compressedMax;

  const getR = (au) =>
    state.scaleMode === 'realistic'
      ? getRealisticOrbitPx(au, maxR)
      : getCompressedOrbitPx(au, maxR);

  const marsR = getR(1.524);
  const jupiterR = getR(5.204);
  const beltInner = marsR + (jupiterR - marsR) * 0.25;
  const beltOuter = marsR + (jupiterR - marsR) * 0.62;

  const sun = getBodyById('sun');
  const sunSize = state.scaleMode === 'realistic' ? 68 : 74;

  // Compute readable scale readout for UI badge
  const neptuneR = getR(30.047);
  const millionKmPerPx = ((30.047 * 149.598) / neptuneR).toFixed(1);

  const orbitsHtml = planets
    .map((p, idx) => {
      const r = getR(p.distanceAU);
      const size = state.scaleMode === 'realistic' ? Math.max(10, p.visualSizePx * 0.72) : p.visualSizePx;
      const dur = state.paused ? 0 : getOrbitDurationSeconds(p, state.speed);
      const startDeg = ((idx * 51) + 18) % 360;
      const isSelected = state.selectedId === p.id;
      const isVisited = getVisitedIds().includes(p.id);
      const moonsHtml =
        state.showMoons && p.satellites
          ? p.satellites
              .map(
                (m, mIdx) => `
            <span class="moon-orbit" style="--m-r:${m.radiusPx}px;--m-dur:${(m.periodSec / Math.max(0.25, Math.min(state.speed, 10))).toFixed(2)}s;--m-delay:-${mIdx * 0.7}s;animation-play-state:${state.paused ? 'paused' : 'running'}">
              <span class="moon-dot" style="width:${m.sizePx}px;height:${m.sizePx}px;background:${m.colour}" title="${m.name}"></span>
            </span>`
              )
              .join('')
          : '';

      return `
        <div class="orbit-ring ${state.showOrbits ? '' : 'no-line'} ${isSelected ? 'is-focused' : ''}"
             style="--orbit-r:${r.toFixed(1)}px;--orbit-dur:${dur ? dur.toFixed(2) : 99999}s;--start-deg:${startDeg}deg;--play-state:${state.paused ? 'paused' : 'running'}">
          <div class="orbit-arm">
            <div class="planet-node ${isSelected ? 'is-selected' : ''}" data-body="${p.id}">
              ${moonsHtml}
              <button type="button"
                      class="planet-hit"
                      data-select-body="${p.id}"
                      aria-label="${p.name}${isVisited ? ' (visited)' : ''} — ${p.type}, ${p.distanceAU} AU from Sun. Press Enter for details."
                      style="--node-size:${size}px">
                ${renderGlobeHtml(p, size, { spin: !state.paused, showRings: true })}
              </button>
              <span class="orbit-label ${state.showLabels ? '' : 'is-hidden'} ${state.selectedId && !isSelected ? 'is-dimmed' : ''}" aria-hidden="true">${p.name}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const sunRingHtml = state.selectedId === 'sun' ? '<span class="sun-focus-ring" aria-hidden="true"></span>' : '';

  stageEl.innerHTML = `
    <div class="orrery-pan" style="--pan-x:${(state.panX || 0).toFixed(1)}px;--pan-y:${(state.panY || 0).toFixed(1)}px">
      <div class="orrery-plane ${state.tiltMode === 'tilted' ? 'is-tilted' : 'is-topdown'}" style="--zoom:${state.zoom}">
        <div class="sun-anchor">
          ${sunRingHtml}
          <button type="button"
                  class="planet-hit sun-hit ${state.selectedId === 'sun' ? 'is-selected' : ''}"
                  data-select-body="sun"
                  aria-label="Sun — G-Type Main-Sequence Star. Press Enter for details.">
            ${renderGlobeHtml(sun, sunSize, { spin: !state.paused, showRings: false })}
          </button>
          <span class="orbit-label sun-label ${state.showLabels ? '' : 'is-hidden'} ${state.selectedId && state.selectedId !== 'sun' ? 'is-dimmed' : ''}" aria-hidden="true">Sun</span>
        </div>
        ${orbitsHtml}
      </div>
    </div>
  `;

  stageEl.querySelectorAll('[data-select-body]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      handlers.onSelect(btn.dataset.selectBody);
    });
  });

  return { beltInner, beltOuter, millionKmPerPx, maxR: neptuneR };
}

/**
 * Renders the responsive vertical scrollable "Space Journey" (default on ≤768px phones).
 */
export function renderJourneyView(rootEl, { onSelect, onBackToSystem, visitedIds }) {
  rootEl.innerHTML = `
    <div class="subpage-back-row">
      <button type="button" class="btn-back-overview" id="btn-journey-back">← Back to Solar System Orbits</button>
    </div>
    <div class="section-head">
      <div>
        <p class="eyebrow">Mobile-Friendly Exploration</p>
        <h2>Vertical Solar System Journey</h2>
        <p class="section-sub">Scroll outward from the Sun to Neptune—built so small screens (320px–375px) remain crystal clear with zero horizontal overflow.</p>
      </div>
    </div>

    <div class="journey-rail">
      ${CELESTIAL_BODIES.map((b, i) => {
        const size = Math.min(86, Math.max(30, Math.round(b.visualSizePx * 1.45)));
        const visited = visitedIds.includes(b.id);
        const showBeltAfter = b.id === 'mars';
        return `
          <article class="glass-card journey-card" data-journey="${b.id}">
            <div class="journey-marker" style="background:${b.colour}" aria-hidden="true"></div>
            <div class="journey-media">
              ${renderGlobeHtml(b, size, { spin: true, showRings: true })}
            </div>
            <div class="journey-body">
              <div class="journey-meta">
                <span class="type-pill">${b.type}</span>
                <span class="au-pill">${b.id === 'sun' ? '0 AU' : b.id === 'moon' ? '384,400 km from Earth' : `${b.distanceAU} AU`}</span>
                ${visited ? '<span class="visited-pill">✓ Visited</span>' : ''}
              </div>
              <h3>${i + 1}. ${b.name}</h3>
              <p>${b.overview}</p>
              <div class="journey-stats">
                <span><strong>Diameter:</strong> ${b.diameterKm.toLocaleString()} km</span>
                <span><strong>Temp:</strong> ${b.meanTempC} °C</span>
                <span><strong>Gravity:</strong> ${b.gravity} m/s²</span>
                <span><strong>Moons:</strong> ${b.moonsCount}</span>
              </div>
              <button type="button" class="btn-primary btn-sm" data-journey-open="${b.id}">Open Full Facts →</button>
            </div>
          </article>
          ${
            showBeltAfter
              ? `<div class="journey-belt-banner" role="note">✦ <strong>Main Asteroid Belt</strong> · 2.1 – 3.3 AU · Millions of rocky remnants between Mars and Jupiter</div>`
              : ''
          }
        `;
      }).join('')}
    </div>
  `;

  rootEl.querySelector('#btn-journey-back')?.addEventListener('click', () => onBackToSystem?.());
  rootEl.querySelectorAll('[data-journey-open]').forEach((btn) => {
    btn.addEventListener('click', () => onSelect(btn.dataset.journeyOpen));
  });
}

/**
 * Renders the Planet Detail Drawer with 15+ data points, Earth comparison bars,
 * fun facts, mission timeline, inline gravity calculator, and printable fact card.
 */
export function renderDetailPanel(panelEl, body, { onClose, onSelect, onCompareAdd, onCycle }) {
  const visitedCount = getVisitedIds().length;
  const diaPct = Math.min(100, (body.diameterKm / 139820) * 100);
  const gravPct = Math.min(100, (body.gravity / 24.79) * 100);
  const earthDiaPct = Math.min(100, (EARTH.diameterKm / 139820) * 100);
  const earthGravPct = Math.min(100, (EARTH.gravity / 24.79) * 100);
  const defaultStats = calcLandingStats(60, 40, body);

  const specs = [
    ['Diameter', `${body.diameterKm.toLocaleString()} km`],
    ['Mass', body.massLabel],
    ['vs Earth Mass', `${body.earthMassRatio.toLocaleString()} M⊕`],
    ['Distance', body.distanceNote || (body.distanceAU === 0 ? 'Center (0 AU)' : `${(body.distanceKm / 1e6).toFixed(1)}M km (${body.distanceAU} AU)`)],
    ['Orbital Period', body.orbitalPeriodLabel],
    ['Day Length', body.dayLengthLabel],
    ['Rotation', body.rotationDirection === 'retrograde' ? 'Retrograde (backwards)' : 'Prograde'],
    ['Axial Tilt', `${body.axialTiltDeg}°`],
    ['Orbital Speed', body.orbitalVelocityKms ? `${body.orbitalVelocityKms} km/s` : '—'],
    ['Escape Velocity', `${body.escapeVelocityKms} km/s`],
    ['Surface Gravity', `${body.gravity} m/s²`],
    ['Mean Temp', `${body.meanTempC} °C`],
    ['Temp Range', body.tempRangeLabel],
    ['Density', `${body.densityGcm3} g/cm³`],
    ['Moons', `${body.moonsCount}${body.notableMoons.length ? ` (${body.notableMoons.slice(0, 2).join(', ')})` : ''}`],
    ['Discovery', body.discovery]
  ];

  panelEl.innerHTML = `
    <div class="panel-header">
      <div class="panel-title-wrap">
        <span class="type-pill">${body.type}</span>
        <h2 id="detail-title">${body.name}</h2>
        <p class="panel-tagline">${body.tagline}</p>
      </div>
      <button type="button" class="icon-btn" id="btn-close-detail" aria-label="Close detail panel (Esc)">×</button>
    </div>

    <div class="panel-action-row">
      <button type="button" class="btn-primary btn-sm" id="btn-back-orrery">← Back to Solar System</button>
      <button type="button" class="btn-secondary btn-sm" id="btn-add-compare">+ Compare</button>
      <button type="button" class="btn-secondary btn-sm" id="btn-print-card" title="Print Fact Card">Print</button>
    </div>

    <div class="panel-scroll">
      <div class="detail-hero">
        ${renderGlobeHtml(body, 112, { spin: true, showRings: true })}
        <div class="detail-hero-meta">
          <span class="visited-pill">Explored ${visitedCount} / ${CELESTIAL_BODIES.length}</span>
          <p>${body.overview}</p>
        </div>
      </div>

      <section class="panel-section">
        <h3>Key NASA Facts (${specs.length} Data Points)</h3>
        <div class="specs-grid">
          ${specs.map(([k, v]) => `<div class="spec-card"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
      </section>

      <section class="panel-section">
        <h3>Comparison vs Earth</h3>
        <div class="earth-comp-row">
          <div class="comp-label"><span>Diameter (${(body.diameterKm / EARTH.diameterKm).toFixed(2)}× Earth)</span><strong>${body.diameterKm.toLocaleString()} km</strong></div>
          <div class="bar-track dual"><div class="bar-fill" style="width:${body.id === 'sun' ? 100 : Math.max(3, diaPct)}%;background:${body.colour}"></div><span class="earth-tick" style="left:${earthDiaPct.toFixed(1)}%" title="Earth reference"></span></div>
        </div>
        <div class="earth-comp-row">
          <div class="comp-label"><span>Gravity (${(body.gravity / EARTH.gravity).toFixed(2)}× Earth)</span><strong>${body.gravity} m/s²</strong></div>
          <div class="bar-track dual"><div class="bar-fill" style="width:${body.id === 'sun' ? 100 : Math.max(3, gravPct)}%;background:${body.colour}"></div><span class="earth-tick" style="left:${earthGravPct.toFixed(1)}%" title="Earth reference"></span></div>
        </div>
      </section>

      <section class="panel-section">
        <h3>Atmosphere Composition</h3>
        <div class="atmo-list">
          ${body.atmosphere
            .map(
              (a) => `
            <div>
              <div class="comp-label"><span>${a.gas}</span><strong>${a.pct}%</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.max(2, a.pct)}%"></div></div>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="panel-section">
        <h3>Fun Facts</h3>
        <ul class="facts-ul">
          ${body.facts.map((f) => `<li>${f}</li>`).join('')}
        </ul>
      </section>

      <section class="panel-section">
        <h3>What if you landed on ${body.name}?</h3>
        <div class="inline-calc">
          <label for="detail-weight-input">Your Earth weight (kg):</label>
          <input id="detail-weight-input" type="number" min="1" max="500" step="1" value="60" />
          <div class="inline-calc-out" id="detail-calc-out">
            <span>Weight: <strong>${defaultStats.weightKg.toFixed(1)} kg</strong></span>
            <span>40 cm jump → <strong>${defaultStats.jumpMeters.toFixed(2)} m</strong></span>
          </div>
        </div>
      </section>

      <section class="panel-section">
        <h3>Notable Space Missions</h3>
        <div class="mission-mini-list">
          ${body.missions
            .map(
              (m) => `
            <div class="mission-mini">
              <div><strong>${m.name}</strong> <span class="agency-badge agency-${m.agency.toLowerCase()}">${m.agency} · ${m.year}</span></div>
              <p>${m.summary}</p>
            </div>`
            )
            .join('')}
        </div>
      </section>

      ${
        body.moonLinkId
          ? `<button type="button" class="btn-secondary full-w" id="btn-moon-jump">${body.moonLinkLabel} →</button>`
          : ''
      }
    </div>

    <div class="panel-footer">
      <button type="button" class="btn-secondary btn-sm" id="btn-prev-detail">‹ Prev</button>
      <button type="button" class="btn-secondary btn-sm" id="btn-next-detail">Next ›</button>
    </div>
  `;

  panelEl.querySelector('#btn-close-detail')?.addEventListener('click', onClose);
  panelEl.querySelector('#btn-back-orrery')?.addEventListener('click', onClose);
  panelEl.querySelector('#btn-add-compare')?.addEventListener('click', () => onCompareAdd(body.id));
  panelEl.querySelector('#btn-print-card')?.addEventListener('click', () => window.print());
  panelEl.querySelector('#btn-prev-detail')?.addEventListener('click', () => onCycle(-1));
  panelEl.querySelector('#btn-next-detail')?.addEventListener('click', () => onCycle(1));
  panelEl.querySelector('#btn-moon-jump')?.addEventListener('click', () => onSelect(body.moonLinkId));

  const wInput = panelEl.querySelector('#detail-weight-input');
  const wOut = panelEl.querySelector('#detail-calc-out');
  wInput?.addEventListener('input', () => {
    const val = Number(wInput.value);
    if (!Number.isFinite(val) || val <= 0 || val > 500) {
      wOut.innerHTML = `<span class="error-text">Enter a weight between 1 and 500 kg.</span>`;
      return;
    }
    const res = calcLandingStats(val, 40, body);
    wOut.innerHTML = `<span>Weight: <strong>${res.weightKg.toFixed(1)} kg</strong></span><span>40 cm jump → <strong>${res.jumpMeters.toFixed(2)} m</strong></span>`;
  });
}

/**
 * Renders the Lab view: Gravity/Jump Calculator, Mission Timeline, and Searchable Fact Cards.
 */
export function renderLabView(rootEl, { onInspect }) {
  let weightKg = 60;
  let jumpCm = 40;
  let agencyFilter = 'ALL';
  let searchQuery = '';
  let onlyBookmarked = false;

  const allMissions = CELESTIAL_BODIES.flatMap((b) =>
    b.missions.map((m) => ({ ...m, bodyId: b.id, bodyName: b.name, colour: b.colour }))
  ).sort((a, b) => a.year - b.year);

  const allFacts = CELESTIAL_BODIES.flatMap((b) =>
    b.facts.map((fact, idx) => ({
      key: `${b.id}-${idx}`,
      bodyId: b.id,
      bodyName: b.name,
      type: b.type,
      colour: b.colour,
      text: fact
    }))
  );

  function paintCalculator() {
    const out = rootEl.querySelector('#lab-calc-grid');
    const err = rootEl.querySelector('#lab-calc-error');
    if (!out || !err) return;

    if (!Number.isFinite(weightKg) || weightKg < 1 || weightKg > 500 || !Number.isFinite(jumpCm) || jumpCm < 5 || jumpCm > 300) {
      err.textContent = 'Please enter a weight (1–500 kg) and vertical jump height (5–300 cm).';
      err.classList.remove('hidden');
      out.innerHTML = '';
      return;
    }
    err.classList.add('hidden');
    const maxWeight = calcLandingStats(weightKg, jumpCm, CELESTIAL_BODIES[0]).weightKg;

    out.innerHTML = CELESTIAL_BODIES.map((b) => {
      const s = calcLandingStats(weightKg, jumpCm, b);
      const pct = Math.min(100, Math.max(2, (s.weightKg / maxWeight) * 100));
      return `
        <article class="calc-card">
          <div class="comp-label"><strong><span class="swatch" style="background:${b.colour}"></span> ${b.name}</strong><span>${b.gravity} m/s²</span></div>
          <div class="calc-nums">
            <div><small>Weight</small><strong>${s.weightKg.toFixed(1)} kg</strong></div>
            <div><small>Jump</small><strong>${s.jumpMeters >= 1 ? `${s.jumpMeters.toFixed(2)} m` : `${s.jumpCm.toFixed(0)} cm`}</strong></div>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${b.colour}"></div></div>
        </article>`;
    }).join('');
  }

  function paintMissions() {
    const list = rootEl.querySelector('#lab-mission-list');
    if (!list) return;
    const filtered = allMissions.filter((m) => agencyFilter === 'ALL' || m.agency === agencyFilter);
    list.innerHTML = filtered.length
      ? filtered
          .map(
            (m) => `
          <article class="timeline-item">
            <span class="timeline-year">${m.year}</span>
            <div class="timeline-body">
              <div class="comp-label">
                <strong>${m.name}</strong>
                <span class="agency-badge agency-${m.agency.toLowerCase()}">${m.agency}</span>
              </div>
              <p>${m.summary}</p>
              <button type="button" class="link-btn" data-inspect="${m.bodyId}">Target: ${m.bodyName} →</button>
            </div>
          </article>`
          )
          .join('')
      : `<div class="empty-state">No missions match agency filter “${agencyFilter}”.</div>`;

    list.querySelectorAll('[data-inspect]').forEach((btn) =>
      btn.addEventListener('click', () => onInspect(btn.dataset.inspect))
    );
  }

  function paintFacts() {
    const grid = rootEl.querySelector('#lab-facts-grid');
    if (!grid) return;
    const saved = getBookmarks();
    const q = searchQuery.trim().toLowerCase();
    const filtered = allFacts.filter((f) => {
      if (onlyBookmarked && !saved.includes(f.key)) return false;
      if (!q) return true;
      return f.text.toLowerCase().includes(q) || f.bodyName.toLowerCase().includes(q) || f.type.toLowerCase().includes(q);
    });

    grid.innerHTML = filtered.length
      ? filtered
          .map((f) => {
            const bm = saved.includes(f.key);
            return `
              <article class="fact-card">
                <div class="comp-label">
                  <span class="fact-body-tag"><span class="swatch" style="background:${f.colour}"></span> ${f.bodyName}</span>
                  <button type="button" class="chip-btn ${bm ? 'active' : ''}" data-bm="${f.key}" aria-pressed="${bm}">${bm ? '★ Saved' : '☆ Save'}</button>
                </div>
                <p>${f.text}</p>
              </article>`;
          })
          .join('')
      : `<div class="empty-state">No facts match your search${onlyBookmarked ? ' among saved bookmarks' : ''}. Try clearing the filter.</div>`;

    grid.querySelectorAll('[data-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBookmark(btn.dataset.bm);
        paintFacts();
      });
    });
  }

  rootEl.innerHTML = `
    <div class="section-head">
      <div>
        <p class="eyebrow">Stretch Goals &amp; Discovery</p>
        <h2>Gravity Lab, Missions &amp; Facts</h2>
        <p class="section-sub">Explore what you would weigh on every world, filter historic ISRO/NASA/ESA missions, and bookmark favorite NASA facts.</p>
      </div>
    </div>

    <article class="glass-card">
      <h3>“What If You Landed On…?” Weight &amp; Jump Calculator</h3>
      <form class="calc-form" id="lab-calc-form" novalidate>
        <label>
          <span>Earth Weight (kg)</span>
          <input id="lab-weight" type="number" min="1" max="500" value="${weightKg}" />
        </label>
        <label>
          <span>Earth Jump Height (cm)</span>
          <input id="lab-jump" type="number" min="5" max="300" value="${jumpCm}" />
        </label>
      </form>
      <p id="lab-calc-error" class="error-banner hidden" role="alert"></p>
      <div id="lab-calc-grid" class="calc-grid"></div>
    </article>

    <article class="glass-card">
      <div class="card-top-bar">
        <h3>Space Mission Timeline</h3>
        <div class="preset-row" role="group" aria-label="Filter missions by agency">
          ${['ALL', 'ISRO', 'NASA', 'ESA', 'JAXA'].map((a) => `<button type="button" class="chip-btn ${a === 'ALL' ? 'active' : ''}" data-agency="${a}">${a}</button>`).join('')}
        </div>
      </div>
      <div id="lab-mission-list" class="timeline-list"></div>
    </article>

    <article class="glass-card">
      <div class="card-top-bar">
        <h3>Searchable Space Fact Cards</h3>
        <div class="fact-controls">
          <input id="fact-search" type="search" placeholder="Search facts (e.g. Olympus, ice, ISRO)…" aria-label="Search space facts" />
          <button type="button" class="chip-btn" id="btn-only-bookmarks" aria-pressed="false">★ Saved Only</button>
        </div>
      </div>
      <div id="lab-facts-grid" class="facts-grid"></div>
    </article>
  `;

  rootEl.querySelector('#lab-weight')?.addEventListener('input', (e) => {
    weightKg = Number(e.target.value);
    paintCalculator();
  });
  rootEl.querySelector('#lab-jump')?.addEventListener('input', (e) => {
    jumpCm = Number(e.target.value);
    paintCalculator();
  });
  rootEl.querySelectorAll('[data-agency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      agencyFilter = btn.dataset.agency;
      rootEl.querySelectorAll('[data-agency]').forEach((x) => x.classList.toggle('active', x === btn));
      paintMissions();
    });
  });
  rootEl.querySelector('#fact-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    paintFacts();
  });
  rootEl.querySelector('#btn-only-bookmarks')?.addEventListener('click', (e) => {
    onlyBookmarked = !onlyBookmarked;
    e.currentTarget.classList.toggle('active', onlyBookmarked);
    e.currentTarget.setAttribute('aria-pressed', String(onlyBookmarked));
    paintFacts();
  });

  paintCalculator();
  paintMissions();
  paintFacts();
}
