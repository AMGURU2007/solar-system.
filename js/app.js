/**
 * Solar System Explorer — Main Entry Point (Pure HTML5 / CSS3 / Vanilla ES6 Modules)
 * Zero external JS/CSS libraries. Zero build step.
 * Student: GURUPRASATH A M (25BCS217) | KG College of Arts and Science | Sem III
 */

import { CELESTIAL_BODIES, getBodyById } from './planets.js';
import { StarfieldCanvas } from './starfield.js';
import { CompareController } from './compare.js';
import { QuizController } from './quiz.js';
import { getPrefs, getVisitedIds, markVisited, updatePrefs } from './storage.js';
import {
  renderDetailPanel,
  renderGlobeHtml,
  renderJourneyView,
  renderLabView,
  renderSystemOrrery
} from './ui.js';

const SPEED_STEPS = [0.5, 1, 10, 100, 500];
const TOUR_INTERVAL_MS = 6500;
const ZOOM_MIN = 0.25;
const ZOOM_MAX = 4.5;

const FOCUS_ZOOM_MAP = {
  sun: 2.5,
  mercury: 3.6,
  venus: 3.1,
  earth: 3.0,
  moon: 3.8,
  mars: 3.3,
  jupiter: 2.35,
  saturn: 2.1,
  uranus: 2.65,
  neptune: 2.65
};

const savedPrefs = getPrefs();
const isSmallScreen = window.innerWidth <= 768;

const state = {
  route: 'system', // 'system' | 'compare' | 'quiz' | 'lab' | 'about'
  speed: SPEED_STEPS.includes(savedPrefs.speed) ? savedPrefs.speed : 1,
  paused: Boolean(savedPrefs.paused),
  pausedBeforeFocus: null,
  scaleMode: savedPrefs.scaleMode === 'realistic' ? 'realistic' : 'compressed',
  tiltMode: savedPrefs.tiltMode === 'topdown' ? 'topdown' : 'tilted',
  showOrbits: savedPrefs.showOrbits !== false,
  showLabels: savedPrefs.showLabels !== false,
  showMoons: savedPrefs.showMoons !== false,
  theme: savedPrefs.theme === 'day-sky' ? 'day-sky' : 'dark',
  journeyMode: isSmallScreen ? true : savedPrefs.viewMode === 'journey',
  zoom: 1,
  panX: 0,
  panY: 0,
  selectedId: null,
  tourActive: false,
  tourIndex: 0
};

let tourTimer = null;

// Core DOM elements
const starCanvas = document.getElementById('starfield-canvas');
const orreryStage = document.getElementById('orrery-stage');
const systemViewport = document.getElementById('system-viewport');
const journeyContainer = document.getElementById('journey-view');
const detailPanel = document.getElementById('detail-panel');
const tourBanner = document.getElementById('tour-banner');
const scaleReadout = document.getElementById('scale-readout');
const fpsBadge = document.getElementById('fps-badge');
const backOverviewBtn = document.getElementById('btn-back-overview');
const zoomSlider = document.getElementById('zoom-slider');
const zoomReadout = document.getElementById('zoom-readout');

function getDefaultZoom() {
  return state.scaleMode === 'realistic' ? 0.55 : 1;
}

function clampZoom(z) {
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Number(z.toFixed(2))));
}

function syncZoomAndBackUI() {
  const pct = Math.round(state.zoom * 100);
  if (zoomReadout) zoomReadout.textContent = `${pct}%`;
  if (zoomSlider) zoomSlider.value = String(pct);

  const isMoved =
    state.selectedId !== null ||
    Math.abs(state.zoom - getDefaultZoom()) > 0.04 ||
    Math.abs(state.panX) > 6 ||
    Math.abs(state.panY) > 6;
  backOverviewBtn?.classList.toggle('hidden', !isMoved);
}

function applyTransformVars() {
  const panEl = orreryStage?.querySelector('.orrery-pan');
  const planeEl = orreryStage?.querySelector('.orrery-plane');
  if (panEl) {
    panEl.style.setProperty('--pan-x', `${state.panX.toFixed(1)}px`);
    panEl.style.setProperty('--pan-y', `${state.panY.toFixed(1)}px`);
  }
  if (planeEl) {
    planeEl.style.setProperty('--zoom', String(state.zoom));
  }
  starfield.setConfig({ zoom: state.zoom });
  syncZoomAndBackUI();
}

// Starfield + Asteroid Belt 2D Canvas
const starfield = new StarfieldCanvas(starCanvas, (fps) => {
  if (fpsBadge) fpsBadge.textContent = `${fps} FPS`;
});

// Controllers
const compareCtrl = new CompareController(document.getElementById('compare-root'), {
  renderGlobeHtml,
  onInspectBody: (id) => selectBody(id)
});
const quizCtrl = new QuizController(document.getElementById('quiz-root'));

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  starfield.setConfig({ theme: state.theme });
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = state.theme === 'dark' ? 'Day Sky' : 'Deep Space';
}

function syncToolbarLabels() {
  const playBtn = document.getElementById('btn-play');
  if (playBtn) {
    playBtn.textContent = state.paused ? '▶ Play' : '⏸ Pause';
    playBtn.classList.toggle('active', !state.paused);
    playBtn.setAttribute('aria-pressed', String(!state.paused));
  }
  const speedBtn = document.getElementById('btn-speed');
  if (speedBtn) speedBtn.textContent = `Speed: ${state.speed}×`;

  const scaleBtn = document.getElementById('btn-scale');
  if (scaleBtn) {
    scaleBtn.textContent = state.scaleMode === 'realistic' ? 'Scale: Realistic AU' : 'Scale: Compressed';
    scaleBtn.classList.toggle('active', state.scaleMode === 'realistic');
  }

  const tiltBtn = document.getElementById('btn-tilt');
  if (tiltBtn) {
    tiltBtn.textContent = state.tiltMode === 'tilted' ? 'View: 3D Tilt' : 'View: Top-Down';
    tiltBtn.classList.toggle('active', state.tiltMode === 'topdown');
  }

  const orbBtn = document.getElementById('btn-orbits');
  if (orbBtn) {
    orbBtn.classList.toggle('active', state.showOrbits);
    orbBtn.setAttribute('aria-pressed', String(state.showOrbits));
  }

  const lblBtn = document.getElementById('btn-labels');
  if (lblBtn) {
    lblBtn.classList.toggle('active', state.showLabels);
    lblBtn.setAttribute('aria-pressed', String(state.showLabels));
  }

  const moonBtn = document.getElementById('btn-moons');
  if (moonBtn) {
    moonBtn.classList.toggle('active', state.showMoons);
    moonBtn.setAttribute('aria-pressed', String(state.showMoons));
  }

  const journeyBtn = document.getElementById('btn-journey');
  if (journeyBtn) {
    journeyBtn.classList.toggle('active', state.journeyMode);
    journeyBtn.textContent = state.journeyMode ? 'Orbit Map' : 'Journey View';
  }

  const tourBtn = document.getElementById('btn-tour');
  if (tourBtn) {
    tourBtn.classList.toggle('is-touring', state.tourActive);
    tourBtn.textContent = state.tourActive ? 'Stop Tour' : 'Guided Tour';
  }
}

function renderOrrery() {
  if (!orreryStage) return;
  const metrics = renderSystemOrrery(orreryStage, state, {
    onSelect: (id) => {
      stopTour();
      selectBody(id);
    }
  });

  if (scaleReadout) {
    scaleReadout.textContent =
      state.scaleMode === 'realistic'
        ? `Realistic AU spacing · 1 px ≈ ${metrics.millionKmPerPx}M km · Neptune = 164.8× Earth (684.1× Mercury)`
        : `Compressed √AU spacing · 1 px ≈ ${metrics.millionKmPerPx}M km avg · Neptune = 164.8× Earth (684.1× Mercury)`;
  }

  starfield.setConfig({
    paused: state.paused || state.route !== 'system' || state.journeyMode,
    speed: state.speed,
    tiltFactor: state.tiltMode === 'tilted' ? 0.42 : 1,
    beltInnerPx: metrics.beltInner,
    beltOuterPx: metrics.beltOuter,
    zoom: state.zoom,
    showBelt: state.route === 'system' && !state.journeyMode
  });

  // Update body quick-jump pills
  document.querySelectorAll('#quick-jump-bar [data-jump]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.jump === state.selectedId);
  });
  syncZoomAndBackUI();
}

function renderJourney() {
  renderJourneyView(journeyContainer, {
    visitedIds: getVisitedIds(),
    onBackToSystem: () => returnToOrbitOverview(),
    onSelect: (id) => {
      stopTour();
      selectBody(id);
    }
  });
}

function focusBodyCamera(id) {
  const stageRect = orreryStage?.getBoundingClientRect();
  if (!stageRect || state.journeyMode || state.route !== 'system') return;

  const targetZoom = FOCUS_ZOOM_MAP[id] || 2.8;
  const stageCenterX = stageRect.left + stageRect.width / 2;
  const stageCenterY = stageRect.top + stageRect.height / 2;
  const isDesktop = window.innerWidth >= 960;
  const unobstructedCenterX = isDesktop
    ? stageRect.left + (stageRect.width - 440) / 2
    : stageCenterX;
  const unobstructedCenterY = isDesktop ? stageCenterY - 16 : stageRect.top + stageRect.height * 0.44;

  if (id === 'sun') {
    state.zoom = clampZoom(targetZoom);
    state.panX = unobstructedCenterX - stageCenterX;
    state.panY = unobstructedCenterY - stageCenterY;
    applyTransformVars();
    return;
  }

  const btn = orreryStage.querySelector(`[data-select-body="${id}"]`);
  if (!btn) {
    state.zoom = clampZoom(targetZoom);
    state.panX = unobstructedCenterX - stageCenterX;
    state.panY = unobstructedCenterY - stageCenterY;
    applyTransformVars();
    return;
  }

  const btnRect = btn.getBoundingClientRect();
  const btnX = btnRect.left + btnRect.width / 2;
  const btnY = btnRect.top + btnRect.height / 2;

  const dx = (btnX - (stageCenterX + state.panX)) / state.zoom;
  const dy = (btnY - (stageCenterY + state.panY)) / state.zoom;

  state.zoom = clampZoom(targetZoom);
  state.panX = (unobstructedCenterX - stageCenterX) - dx * state.zoom;
  state.panY = (unobstructedCenterY - stageCenterY) - dy * state.zoom;
  applyTransformVars();
}

function returnToOrbitOverview() {
  stopTour();
  state.journeyMode = false;
  updatePrefs({ viewMode: 'system' });
  state.selectedId = null;
  if (state.pausedBeforeFocus !== null) {
    state.paused = state.pausedBeforeFocus;
    state.pausedBeforeFocus = null;
  }
  state.zoom = getDefaultZoom();
  state.panX = 0;
  state.panY = 0;
  document.body.classList.remove('panel-open');
  detailPanel.classList.remove('open');
  detailPanel.setAttribute('aria-hidden', 'true');
  if (state.route !== 'system') {
    switchRoute('system', { resetView: false });
  } else {
    systemViewport.classList.remove('hidden');
    journeyContainer.classList.add('hidden');
    syncToolbarLabels();
    if (orreryStage?.querySelector('.orrery-plane')) {
      syncOrrerySelectionInPlace();
      applyTransformVars();
    } else {
      renderOrrery();
    }
  }
}

function syncOrrerySelectionInPlace() {
  if (!orreryStage) return;
  const playVal = state.paused ? 'paused' : 'running';

  // Update play state & focus highlight on every orbit ring WITHOUT wiping innerHTML
  orreryStage.querySelectorAll('.orbit-ring').forEach((ring) => {
    ring.style.setProperty('--play-state', playVal);
    const bodyId = ring.querySelector('[data-select-body]')?.dataset.selectBody;
    ring.classList.toggle('is-focused', Boolean(state.selectedId && bodyId === state.selectedId));
  });

  // Update moon orbits play state
  orreryStage.querySelectorAll('.moon-orbit').forEach((m) => {
    m.style.animationPlayState = playVal;
  });

  // Update spinning planet spheres & clouds
  orreryStage.querySelectorAll('.planet-sphere, .planet-clouds').forEach((el) => {
    el.classList.toggle('is-spinning', !state.paused);
  });

  // Update selected & label dimmed states
  orreryStage.querySelectorAll('.planet-node').forEach((node) => {
    node.classList.toggle('is-selected', node.dataset.body === state.selectedId);
  });
  const sunHit = orreryStage.querySelector('.sun-hit');
  if (sunHit) sunHit.classList.toggle('is-selected', state.selectedId === 'sun');

  // Toggle Sun focus ring dynamically so its draw animation plays freshly
  const sunAnchor = orreryStage.querySelector('.sun-anchor');
  if (sunAnchor) {
    const existing = sunAnchor.querySelector('.sun-focus-ring');
    if (state.selectedId === 'sun' && !existing) {
      const ring = document.createElement('span');
      ring.className = 'sun-focus-ring';
      ring.setAttribute('aria-hidden', 'true');
      sunAnchor.prepend(ring);
    } else if (state.selectedId !== 'sun' && existing) {
      existing.remove();
    }
  }

  // Dim non-selected labels
  orreryStage.querySelectorAll('.orbit-label').forEach((lbl) => {
    const owner = lbl.classList.contains('sun-label')
      ? 'sun'
      : lbl.closest('.planet-node')?.dataset.body;
    lbl.classList.toggle('is-dimmed', Boolean(state.selectedId && owner !== state.selectedId));
  });

  // Sync bottom quick-jump pills
  document.querySelectorAll('#quick-jump-bar [data-jump]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.jump === state.selectedId);
  });
  starfield.setConfig({ paused: state.paused || state.route !== 'system' || state.journeyMode });
}

function selectBody(id) {
  const body = getBodyById(id);
  if (!body) return;

  // Pause orbital motion cleanly on focus so the zoomed planet stays rock-steady
  if (state.selectedId === null && state.pausedBeforeFocus === null) {
    state.pausedBeforeFocus = state.paused;
  }
  if (state.route === 'system' && !state.journeyMode) {
    state.paused = true;
  }

  state.selectedId = id;
  markVisited(id);
  document.body.classList.add('panel-open');

  renderDetailPanel(detailPanel, body, {
    onClose: () => returnToOrbitOverview(),
    onSelect: (nextId) => {
      stopTour();
      selectBody(nextId);
    },
    onCompareAdd: (cmpId) => {
      closeDetail();
      compareCtrl.addBody(cmpId);
      switchRoute('compare');
    },
    onCycle: (dir) => {
      stopTour();
      cycleBody(dir);
    }
  });

  detailPanel.classList.add('open');
  detailPanel.setAttribute('aria-hidden', 'false');
  syncToolbarLabels();

  // In-place highlight + orbit-draw animation + smooth GPU camera zoom!
  if (state.route === 'system' && !state.journeyMode) {
    if (!orreryStage?.querySelector('.orrery-plane')) {
      renderOrrery();
    }
    syncOrrerySelectionInPlace();
    requestAnimationFrame(() => focusBodyCamera(id));
  } else if (state.journeyMode) {
    renderJourney();
  }
}

function closeDetail() {
  state.selectedId = null;
  if (state.pausedBeforeFocus !== null) {
    state.paused = state.pausedBeforeFocus;
    state.pausedBeforeFocus = null;
  }
  document.body.classList.remove('panel-open');
  detailPanel.classList.remove('open');
  detailPanel.setAttribute('aria-hidden', 'true');
  syncToolbarLabels();
  renderOrrery();
}

function cycleBody(dir) {
  const idx = state.selectedId ? CELESTIAL_BODIES.findIndex((b) => b.id === state.selectedId) : -1;
  const next = (idx + dir + CELESTIAL_BODIES.length) % CELESTIAL_BODIES.length;
  selectBody(CELESTIAL_BODIES[next].id);
}

function switchRoute(route, { resetView = true } = {}) {
  state.route = route;
  document.querySelectorAll('[data-view]').forEach((sec) => {
    sec.classList.toggle('is-active', sec.dataset.view === route);
  });
  document.querySelectorAll('#main-nav [data-route]').forEach((btn) => {
    const active = btn.dataset.route === route;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
  });

  if (route === 'system') {
    if (resetView) {
      state.journeyMode = false;
      state.selectedId = null;
      if (state.pausedBeforeFocus !== null) {
        state.paused = state.pausedBeforeFocus;
        state.pausedBeforeFocus = null;
      }
      state.zoom = getDefaultZoom();
      state.panX = 0;
      state.panY = 0;
      document.body.classList.remove('panel-open');
      detailPanel.classList.remove('open');
      detailPanel.setAttribute('aria-hidden', 'true');
    }
    systemViewport.classList.toggle('hidden', state.journeyMode);
    journeyContainer.classList.toggle('hidden', !state.journeyMode);
    if (state.journeyMode) renderJourney();
    syncToolbarLabels();
    renderOrrery();
  } else {
    starfield.setConfig({ showBelt: false });
    if (route === 'compare') compareCtrl.render();
    if (route === 'quiz') quizCtrl.render();
    if (route === 'lab') renderLabView(document.getElementById('lab-root'), { onInspect: selectBody });
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startTour() {
  state.tourActive = true;
  state.tourIndex = 0;
  if (state.route !== 'system') switchRoute('system');
  syncToolbarLabels();
  showTourStep(0);
  tourTimer = window.setInterval(() => {
    state.tourIndex = (state.tourIndex + 1) % CELESTIAL_BODIES.length;
    showTourStep(state.tourIndex);
  }, TOUR_INTERVAL_MS);
}

function showTourStep(idx) {
  const body = CELESTIAL_BODIES[idx];
  selectBody(body.id);
  tourBanner.classList.remove('hidden');
  tourBanner.innerHTML = `
    <div class="tour-head">
      <span class="type-pill">Guided Tour · ${idx + 1} / ${CELESTIAL_BODIES.length}</span>
      <div class="tour-btns">
        <button type="button" class="chip-btn" id="tour-prev">‹ Prev</button>
        <button type="button" class="chip-btn" id="tour-next">Next ›</button>
        <button type="button" class="chip-btn" id="tour-stop">Stop</button>
      </div>
    </div>
    <p class="tour-text"><strong>${body.name}:</strong> ${body.narration}</p>
    <div class="tour-progress"><div style="width:${((idx + 1) / CELESTIAL_BODIES.length) * 100}%"></div></div>
  `;
  tourBanner.querySelector('#tour-prev')?.addEventListener('click', () => {
    state.tourIndex = (state.tourIndex - 1 + CELESTIAL_BODIES.length) % CELESTIAL_BODIES.length;
    showTourStep(state.tourIndex);
  });
  tourBanner.querySelector('#tour-next')?.addEventListener('click', () => {
    state.tourIndex = (state.tourIndex + 1) % CELESTIAL_BODIES.length;
    showTourStep(state.tourIndex);
  });
  tourBanner.querySelector('#tour-stop')?.addEventListener('click', stopTour);
}

function stopTour() {
  if (!state.tourActive && !tourTimer) return;
  state.tourActive = false;
  if (tourTimer) {
    window.clearInterval(tourTimer);
    tourTimer = null;
  }
  tourBanner.classList.add('hidden');
  syncToolbarLabels();
}

function buildQuickJumpBar() {
  const bar = document.getElementById('quick-jump-bar');
  if (!bar) return;
  bar.innerHTML = CELESTIAL_BODIES.map(
    (b) => `
    <button type="button" class="jump-pill" data-jump="${b.id}">
      <span class="swatch" style="background:${b.colour}"></span>
      <span>${b.name}</span>
    </button>`
  ).join('');
  bar.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTour();
      if (state.route !== 'system' || state.journeyMode) {
        state.journeyMode = false;
        switchRoute('system', { resetView: false });
      }
      selectBody(btn.dataset.jump);
    });
  });
}

function bindDragToPan() {
  if (!orreryStage) return;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let startPanX = 0;
  let startPanY = 0;

  orreryStage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || e.target.closest('input')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startPanX = state.panX;
    startPanY = state.panY;
    orreryStage.classList.add('is-dragging');
    orreryStage.setPointerCapture?.(e.pointerId);
  });

  orreryStage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    state.panX = startPanX + (e.clientX - startX);
    state.panY = startPanY + (e.clientY - startY);
    applyTransformVars();
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    orreryStage.classList.remove('is-dragging');
  };
  orreryStage.addEventListener('pointerup', endDrag);
  orreryStage.addEventListener('pointercancel', endDrag);
}

function bindEvents() {
  document.querySelectorAll('#main-nav [data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTour();
      if (btn.dataset.route === 'system') returnToOrbitOverview();
      else switchRoute(btn.dataset.route);
    });
  });

  // All "← Back to Solar System" buttons across System, Journey, Compare, Quiz, Lab, About
  backOverviewBtn?.addEventListener('click', () => returnToOrbitOverview());
  document.querySelectorAll('[data-back-system]').forEach((btn) => {
    btn.addEventListener('click', () => returnToOrbitOverview());
  });

  document.getElementById('btn-play')?.addEventListener('click', () => {
    state.pausedBeforeFocus = null;
    state.paused = !state.paused;
    updatePrefs({ paused: state.paused });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-speed')?.addEventListener('click', () => {
    const idx = SPEED_STEPS.indexOf(state.speed);
    state.speed = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    state.paused = false;
    state.pausedBeforeFocus = null;
    updatePrefs({ speed: state.speed, paused: false });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-scale')?.addEventListener('click', () => {
    state.scaleMode = state.scaleMode === 'compressed' ? 'realistic' : 'compressed';
    state.zoom = getDefaultZoom();
    state.panX = 0;
    state.panY = 0;
    updatePrefs({ scaleMode: state.scaleMode });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-tilt')?.addEventListener('click', () => {
    state.tiltMode = state.tiltMode === 'tilted' ? 'topdown' : 'tilted';
    updatePrefs({ tiltMode: state.tiltMode });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-orbits')?.addEventListener('click', () => {
    state.showOrbits = !state.showOrbits;
    updatePrefs({ showOrbits: state.showOrbits });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-labels')?.addEventListener('click', () => {
    state.showLabels = !state.showLabels;
    updatePrefs({ showLabels: state.showLabels });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-moons')?.addEventListener('click', () => {
    state.showMoons = !state.showMoons;
    updatePrefs({ showMoons: state.showMoons });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-journey')?.addEventListener('click', () => {
    stopTour();
    state.journeyMode = !state.journeyMode;
    updatePrefs({ viewMode: state.journeyMode ? 'journey' : 'system' });
    syncToolbarLabels();
    switchRoute('system', { resetView: false });
  });

  document.getElementById('btn-tour')?.addEventListener('click', () => {
    if (state.tourActive) stopTour();
    else startTour();
  });

  document.getElementById('btn-theme')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'day-sky' : 'dark';
    updatePrefs({ theme: state.theme });
    applyTheme();
  });

  document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
    state.zoom = clampZoom(state.zoom + 0.35);
    applyTransformVars();
  });
  document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
    state.zoom = clampZoom(state.zoom - 0.35);
    applyTransformVars();
  });
  zoomSlider?.addEventListener('input', (e) => {
    state.zoom = clampZoom(Number(e.target.value) / 100);
    applyTransformVars();
  });
  document.getElementById('btn-reset')?.addEventListener('click', () => returnToOrbitOverview());

  // Smooth wheel zoom inside system viewport (25% -> 450%)
  systemViewport?.addEventListener(
    'wheel',
    (e) => {
      if (state.route !== 'system' || state.journeyMode) return;
      e.preventDefault();
      const step = state.zoom >= 2 ? 0.25 : 0.14;
      state.zoom = clampZoom(state.zoom + (e.deltaY > 0 ? -step : step));
      applyTransformVars();
    },
    { passive: false }
  );

  bindDragToPan();

  // Mobile nav drawer toggle
  const menuBtn = document.getElementById('btn-mobile-menu');
  const mainNav = document.getElementById('main-nav');
  menuBtn?.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mainNav?.querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    })
  );

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (state.route === 'quiz') {
      quizCtrl.handleKey(e);
      if (e.key !== 'Escape') return;
    }

    if (e.key === 'Escape' || (e.key.toLowerCase() === 'r' && state.route === 'system')) {
      returnToOrbitOverview();
    } else if ((e.key === '+' || e.key === '=') && state.route === 'system' && !state.journeyMode) {
      state.zoom = clampZoom(state.zoom + 0.35);
      applyTransformVars();
    } else if ((e.key === '-' || e.key === '_') && state.route === 'system' && !state.journeyMode) {
      state.zoom = clampZoom(state.zoom - 0.35);
      applyTransformVars();
    } else if (e.key === ' ') {
      if (state.route === 'system' && !state.journeyMode) {
        e.preventDefault();
        document.getElementById('btn-play')?.click();
      }
    } else if (e.key === 'ArrowRight' && state.selectedId) {
      cycleBody(1);
    } else if (e.key === 'ArrowLeft' && state.selectedId) {
      cycleBody(-1);
    } else if (e.key.toLowerCase() === 'o' && state.route === 'system') {
      document.getElementById('btn-orbits')?.click();
    } else if (e.key.toLowerCase() === 'l' && state.route === 'system') {
      document.getElementById('btn-labels')?.click();
    }
  });

  window.addEventListener('resize', () => {
    if (state.route === 'system' && !state.journeyMode) renderOrrery();
  });
}

// Init
applyTheme();
buildQuickJumpBar();
syncToolbarLabels();
bindEvents();
switchRoute('system');
starfield.start();
