/* ==========================================================================
   SOLAR SYSTEM EXPLORER — Data Loader, Telemetry Drawer, Details & Facts
   Integrates approved local globe renders (assets/textures/*.jpg) with
   seamless offline procedural Canvas fallback (including Neptune).
   ========================================================================== */

import { drawShadedPlanet2D } from './textures.js';
import { Storage } from './storage.js';

const thumbDataUrlCache = new Map();

export function getPlanetFallbackDataUrl(body, size = 128) {
  const key = `${body.id}-${size}`;
  if (thumbDataUrlCache.has(key)) return thumbDataUrlCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#030612';
  ctx.fillRect(0, 0, size, size);
  const r = body.hasRings ? size * 0.25 : size * 0.36;
  drawShadedPlanet2D(ctx, size / 2, size / 2, r, body.id, {
    rotationOffset: 0.24,
    atmosphereColor: body.atmosphereColor
  });
  const url = canvas.toDataURL('image/png');
  thumbDataUrlCache.set(key, url);
  return url;
}

export function getCategoryBadgeClass(category) {
  switch (category) {
    case 'Star': return 'category-badge cat-star';
    case 'Gas Giant': return 'category-badge cat-gas';
    case 'Ice Giant': return 'category-badge cat-ice';
    default: return 'category-badge';
  }
}

export async function loadSolarData() {
  const res = await fetch('./data/planets.json');
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} while fetching data/planets.json`);
  }
  return res.json();
}

/* ---------- Inline SVG Icon Helper for Key Stats ---------- */
const STAT_ICONS = {
  diameter: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M4 12h16"/></svg>',
  mass: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M5 8h14M6 8l-2 6h4l-2-6zM18 8l-2 6h4l-2-6z"/></svg>',
  distance: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="2"/><path d="M9 12h7"/></svg>',
  orbit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="12" rx="9" ry="5"/><circle cx="12" cy="12" r="2"/></svg>',
  spin: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
  gravity: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v14m0 0-5-5m5 5 5-5M5 21h14"/></svg>',
  temp: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>',
  moons: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>'
};

/* ---------- Right-Hand Telemetry Drawer Renderer ---------- */
export function populateTelemetryDrawer(body) {
  const thumbEl = document.getElementById('drawer-planet-thumb');
  if (thumbEl) {
    thumbEl.alt = `${body.name} preview`;
    thumbEl.onerror = () => {
      thumbEl.onerror = null;
      thumbEl.src = getPlanetFallbackDataUrl(body, 112);
    };
    thumbEl.src = body.image || getPlanetFallbackDataUrl(body, 112);
    thumbEl.classList.remove('d-none');
  }

  const catBadge = document.getElementById('drawer-category-badge');
  catBadge.className = getCategoryBadgeClass(body.category);
  catBadge.textContent = body.category;

  document.getElementById('drawer-order-badge').textContent =
    body.orderFromSun === 0 ? 'System Star' : `Planet #${body.orderFromSun}`;
  document.getElementById('drawer-planet-name').textContent = body.name;
  document.getElementById('drawer-planet-subtitle').textContent =
    `${body.category} · ${body.subtitle}`;

  const compareBtn = document.getElementById('btn-drawer-compare');
  if (compareBtn) compareBtn.textContent = `Compare ${body.name}`;

  const physicalRows = [
    ['Diameter', body.stats.diameterDisplay],
    ['Mass', body.stats.massKg],
    ['Surface Gravity', body.stats.gravityDisplay],
    ['Average Temp', body.stats.tempDisplay],
    ['Mean Density', body.stats.meanDensity],
    ['Moons', body.orderFromSun === 0 ? '8 Planets' : String(body.moonsCount)]
  ];

  const orbitalRows = [
    ['Distance from Sun', body.stats.distanceFromSunDisplay],
    ['Orbital Period', body.stats.orbitalPeriodDisplay],
    ['Rotation Period', body.stats.rotationPeriodDisplay],
    ['Orbital Velocity', body.stats.orbitalVelocityDisplay],
    ['Axial Tilt', `${body.axialTilt}°`]
  ];

  document.getElementById('drawer-physical-rows').innerHTML = physicalRows
    .map(([k, v]) => `<div class="telemetry-row"><span>${k}</span><strong>${v}</strong></div>`)
    .join('');

  document.getElementById('drawer-orbital-rows').innerHTML = orbitalRows
    .map(([k, v]) => `<div class="telemetry-row"><span>${k}</span><strong>${v}</strong></div>`)
    .join('');

  document.getElementById('drawer-quick-fact').textContent = body.highlights[0] || body.orbitFact;
}

/* ---------- Details Dashboard Preview Thumbnails ---------- */
function renderDetailThumbnails(body) {
  const c1 = document.getElementById('thumb-surface');
  if (c1) {
    const ctx = c1.getContext('2d');
    ctx.clearRect(0, 0, c1.width, c1.height);
    ctx.fillStyle = '#030612';
    ctx.fillRect(0, 0, c1.width, c1.height);
    drawShadedPlanet2D(ctx, c1.width / 2, c1.height / 2 + 2, body.hasRings ? 18 : 26, body.id, {
      rotationOffset: 0.25,
      atmosphereColor: body.atmosphereColor
    });
  }

  const c2 = document.getElementById('thumb-moon');
  const moonLabel = document.getElementById('thumb-moon-label');
  if (moonLabel) {
    moonLabel.textContent = body.id === 'sun' ? 'Corona' : body.moonsCount > 0 ? `Moons (${body.moonsCount})` : 'No Moons';
  }
  if (c2) {
    const ctx = c2.getContext('2d');
    ctx.clearRect(0, 0, c2.width, c2.height);
    ctx.fillStyle = '#030612';
    ctx.fillRect(0, 0, c2.width, c2.height);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(c2.width / 2, c2.height / 2, 46, 16, -0.15, 0, Math.PI * 2);
    ctx.stroke();

    drawShadedPlanet2D(ctx, c2.width / 2, c2.height / 2, body.hasRings ? 14 : 18, body.id, {
      rotationOffset: 0.1,
      atmosphereColor: body.atmosphereColor
    });

    if (body.moonsCount > 0) {
      drawShadedPlanet2D(ctx, c2.width / 2 + 38, c2.height / 2 - 10, 7, 'moon', { rotationOffset: 0.3 });
    }
  }

  const c3 = document.getElementById('thumb-scale');
  if (c3) {
    const ctx = c3.getContext('2d');
    ctx.clearRect(0, 0, c3.width, c3.height);
    ctx.fillStyle = '#030612';
    ctx.fillRect(0, 0, c3.width, c3.height);
    const isEarth = body.id === 'earth';
    const earthR = body.scaleRelativeToEarth > 3 ? 7 : 15;
    const otherR = isEarth
      ? 15
      : Math.max(6, Math.min(26, earthR * Math.pow(body.scaleRelativeToEarth, body.scaleRelativeToEarth > 2 ? 0.5 : 0.85)));

    drawShadedPlanet2D(ctx, isEarth ? c3.width / 2 : 40, c3.height / 2, earthR, 'earth', { atmosphereColor: '#38BDF8' });
    if (!isEarth) {
      drawShadedPlanet2D(ctx, 94, c3.height / 2, otherR, body.id, { atmosphereColor: body.atmosphereColor });
    }
  }
}

/* ---------- Details Dashboard Full Renderer ---------- */
export function renderPlanetDetails(body, bodies, detailViewport, mode = 'surface', onSelectPlanet) {
  const strip = document.getElementById('details-planet-strip');
  if (strip) {
    strip.innerHTML = bodies
      .map(
        (b) => `
        <button type="button" class="planet-sel-pill ${b.id === body.id ? 'active' : ''}" data-body-id="${b.id}">
          <span class="mini-swatch" style="background:${b.accentColor}"></span>
          <span>${b.name}</span>
        </button>`
      )
      .join('');
    strip.querySelectorAll('[data-body-id]').forEach((btn) => {
      btn.addEventListener('click', () => onSelectPlanet(btn.dataset.bodyId));
    });
  }

  const catBadge = document.getElementById('detail-category-badge');
  catBadge.className = getCategoryBadgeClass(body.category);
  catBadge.textContent = body.category;

  document.getElementById('detail-order-badge').textContent =
    body.orderFromSun === 0 ? 'Center of System' : `Orbit #${body.orderFromSun} from Sun`;
  document.getElementById('detail-name').textContent = body.name;
  document.getElementById('detail-subtitle').textContent = body.subtitle;

  const keyStats = [
    { icon: STAT_ICONS.diameter, label: 'Diameter', value: body.stats.diameterDisplay },
    { icon: STAT_ICONS.mass, label: 'Mass', value: body.stats.massKg },
    { icon: STAT_ICONS.distance, label: 'Distance', value: body.stats.distanceFromSunDisplay },
    { icon: STAT_ICONS.orbit, label: 'Orbital Period', value: body.stats.orbitalPeriodDisplay },
    { icon: STAT_ICONS.spin, label: 'Rotation Period', value: body.stats.rotationPeriodDisplay },
    { icon: STAT_ICONS.gravity, label: 'Gravity', value: body.stats.gravityDisplay },
    { icon: STAT_ICONS.temp, label: 'Temperature', value: body.stats.tempDisplay },
    { icon: STAT_ICONS.moons, label: body.orderFromSun === 0 ? 'Satellites' : 'Moons', value: body.orderFromSun === 0 ? '8 Planets' : `${body.moonsCount} (${body.primaryMoons.slice(0, 2).join(', ')})` }
  ];

  document.getElementById('detail-key-stats').innerHTML = keyStats
    .map(
      (s) => `
      <div class="key-stat-card">
        <span class="key-stat-icon">${s.icon}</span>
        <div>
          <span class="key-stat-label">${s.label}</span>
          <span class="key-stat-value">${s.value}</span>
        </div>
      </div>`
    )
    .join('');

  document.getElementById('detail-description').textContent = body.description;

  document.getElementById('detail-atmosphere-bars').innerHTML = body.atmosphere
    .map(
      (g) => `
      <div class="atmo-row">
        <div class="atmo-row-top">
          <span class="text-light">${g.gas}</span>
          <span class="text-cyan fw-semibold">${g.percent}%</span>
        </div>
        <div class="atmo-bar-track">
          <div class="atmo-bar-fill" style="width:${Math.max(3, Math.min(100, g.percent))}%"></div>
        </div>
      </div>`
    )
    .join('');

  document.getElementById('detail-highlights-list').innerHTML = body.highlights
    .map((h) => `<li>${h}</li>`)
    .join('');

  const orbExpl = document.getElementById('detail-orbit-explanation');
  if (orbExpl) orbExpl.textContent = body.orbitFact || body.surfaceNote;

  // Bind stepped explanation switcher cleanly (Step 1: Stats, Step 2: Explanations)
  const setDetailStep = (step) => {
    const p1 = document.getElementById('detail-step-panel-1');
    const p2 = document.getElementById('detail-step-panel-2');
    p1?.classList.toggle('d-none', step !== '1');
    p2?.classList.toggle('d-none', step !== '2');
    document.querySelectorAll('.detail-step-btn').forEach((btn) => {
      const active = btn.dataset.detailStep === step;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };
  document.querySelectorAll('.detail-step-btn').forEach((btn) => {
    btn.onclick = () => setDetailStep(btn.dataset.detailStep);
  });
  const go2 = document.getElementById('btn-go-step-2');
  const go1 = document.getElementById('btn-go-step-1');
  if (go2) go2.onclick = () => setDetailStep('2');
  if (go1) go1.onclick = () => setDetailStep('1');
  setDetailStep('1');

  const cmpBtn = document.getElementById('btn-detail-compare');
  if (cmpBtn) cmpBtn.textContent = `Compare ${body.name}`;

  updateDetailModeUI(body, mode);
  renderDetailThumbnails(body);

  if (detailViewport) {
    detailViewport.setBody(body, mode);
  }
}

export function updateDetailModeUI(body, mode) {
  const modeBadge = document.getElementById('detail-viewport-mode-badge');
  const caption = document.getElementById('detail-viewport-caption');
  document.querySelectorAll('.detail-thumb-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.detailMode === mode);
  });

  if (mode === 'surface') {
    modeBadge.textContent = 'Surface View';
    caption.textContent = body.surfaceNote;
  } else if (mode === 'moon') {
    modeBadge.textContent = body.id === 'sun' ? 'Solar Corona' : 'Moon System';
    caption.textContent = body.moonNote;
  } else {
    modeBadge.textContent = 'Scale vs Earth';
    caption.textContent = body.id === 'earth'
      ? 'Earth serves as our 1.0× reference diameter (12,742 km).'
      : `${body.name} is ${body.scaleRelativeToEarth}× Earth's diameter (relative visual preview).`;
  }
}

/* ---------- Space Facts, Record Breakers & Random Fact Spotlight ---------- */
export function initSpaceFactsView(solarData, onOpenPlanet, showToast) {
  const bodies = solarData.bodies;
  const extraFacts = solarData.extraFacts || [];

  const records = [
    { label: 'Largest World', id: 'jupiter', val: '139,820 km wide' },
    { label: 'Hottest Surface', id: 'venus', val: '464 °C avg' },
    { label: 'Coldest Atmosphere', id: 'uranus', val: '-224 °C recorded' },
    { label: 'Fastest Orbit', id: 'mercury', val: '47.36 km/s' },
    { label: 'Shortest Day', id: 'jupiter', val: '9h 55m spin' },
    { label: 'Most Moons', id: 'saturn', val: '146 confirmed' }
  ];

  const rbGrid = document.getElementById('record-breakers-grid');
  if (rbGrid) {
    rbGrid.innerHTML = records
      .map((rec) => {
        const b = bodies.find((x) => x.id === rec.id);
        return `
          <div class="record-card" data-rb-id="${rec.id}" role="button" tabindex="0">
            <div class="record-label">${rec.label}</div>
            <div class="record-planet" style="color:${b?.accentColor || '#fff'}">${b?.name || rec.id}</div>
            <div class="record-val">${rec.val}</div>
          </div>`;
      })
      .join('');
    rbGrid.querySelectorAll('[data-rb-id]').forEach((card) => {
      card.addEventListener('click', () => onOpenPlanet(card.dataset.rbId));
    });
  }

  const allFacts = [
    ...extraFacts,
    ...bodies.map((b) => ({
      id: `orbit-${b.id}`,
      title: `${b.name}: ${b.subtitle}`,
      category: b.factCategory || 'Orbits & Physics',
      planet: b.name,
      detail: b.orbitFact
    }))
  ];

  // Random Space Fact Spotlight
  let lastRandomId = null;
  document.getElementById('btn-random-fact')?.addEventListener('click', () => {
    const pool = allFacts.filter((f) => f.id !== lastRandomId);
    const chosen = pool[Math.floor(Math.random() * pool.length)] || allFacts[0];
    lastRandomId = chosen.id;

    const spot = document.getElementById('random-fact-spotlight');
    document.getElementById('rf-title').textContent = `${chosen.title} (${chosen.planet})`;
    document.getElementById('rf-detail').textContent = chosen.detail;
    document.getElementById('rf-category').textContent = chosen.category;
    spot?.classList.remove('d-none');
    spot?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    showToast?.('Random space fact loaded!');
  });

  const categories = ['All', 'Bookmarked', 'Sun & Energy', 'Rocky Worlds', 'Gas & Ice Giants', 'Orbits & Physics', 'Moons & Rings'];
  let activeCategory = 'All';
  let searchQuery = '';

  const pillsEl = document.getElementById('facts-filter-pills');
  const gridEl = document.getElementById('facts-cards-grid');
  const searchEl = document.getElementById('facts-search-input');

  function renderPills() {
    if (!pillsEl) return;
    pillsEl.innerHTML = categories
      .map((cat) => `<button type="button" class="preset-chip ${cat === activeCategory ? 'active' : ''}" data-fact-cat="${cat}">${cat}</button>`)
      .join('');
    pillsEl.querySelectorAll('[data-fact-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.factCat;
        renderPills();
        renderFacts();
      });
    });
  }

  function renderFacts() {
    if (!gridEl) return;
    const bookmarks = Storage.getBookmarks();
    const q = searchQuery.trim().toLowerCase();

    const filtered = allFacts.filter((f) => {
      if (activeCategory === 'Bookmarked' && !bookmarks.includes(f.id)) return false;
      if (activeCategory !== 'All' && activeCategory !== 'Bookmarked' && f.category !== activeCategory) return false;
      if (q && !(`${f.title} ${f.detail} ${f.planet} ${f.category}`.toLowerCase().includes(q))) return false;
      return true;
    });

    if (!filtered.length) {
      gridEl.innerHTML = `
        <div class="col-12">
          <div class="glass-panel p-4 text-center text-slate">
            ${activeCategory === 'Bookmarked'
              ? 'No bookmarked facts yet. Click the star icon on any card to save it locally.'
              : 'No matching space facts found. Try another search keyword.'}
          </div>
        </div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((f) => {
        const isSaved = bookmarks.includes(f.id);
        return `
          <div class="col-md-6 col-lg-4">
            <article class="glass-panel fact-card">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                <div class="d-flex flex-wrap gap-1">
                  <span class="category-badge">${f.category}</span>
                  <span class="order-badge">${f.planet}</span>
                </div>
                <button type="button" class="fact-bookmark-btn ${isSaved ? 'saved' : ''}" data-bm-id="${f.id}" title="${isSaved ? 'Remove bookmark' : 'Save fact'}" aria-label="Bookmark fact">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </button>
              </div>
              <h4 class="h6 display-font text-light mb-2">${f.title}</h4>
              <p class="small text-slate mb-0 flex-grow-1">${f.detail}</p>
            </article>
          </div>`;
      })
      .join('');

    gridEl.querySelectorAll('[data-bm-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const { saved } = Storage.toggleBookmark(btn.dataset.bmId);
        renderFacts();
        showToast?.(saved ? 'Fact bookmarked to LocalStorage' : 'Bookmark removed');
      });
    });
  }

  searchEl?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderFacts();
  });

  renderPills();
  renderFacts();
}
