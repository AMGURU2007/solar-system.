/**
 * Solar System Explorer — Main Entry Point (Pure HTML5 / CSS3 / 2D Canvas / Vanilla ES6)
 * Zero external libraries. Zero build step.
 * Student: GURUPRASATH A M (25BCS217) | KG College of Arts and Science | Sem III
 */

import { CELESTIAL_BODIES, getBodyById } from './planets.js';
import { SolarCanvasEngine } from './solar-canvas.js';
import { CompareController } from './compare.js';
import { QuizController } from './quiz.js';
import { getPrefs, getVisitedIds, markVisited, updatePrefs } from './storage.js';
import {
  renderDetailPanel,
  renderGlobeHtml,
  renderJourneyView,
  renderLabView
} from './ui.js';

const SPEED_STEPS = [0.5, 1, 10, 100, 500];
const TOUR_INTERVAL_MS = 6500;
const savedPrefs = getPrefs();

// Only auto-default to vertical Journey on narrow phone widths (≤ 520px),
// so laptops, tablets, and split-screen browsers always open on the orbiting Solar System!
const isPhoneScreen = window.innerWidth <= 520;

const state = {
  route: 'system', // 'system' | 'compare' | 'quiz' | 'lab' | 'about'
  speed: SPEED_STEPS.includes(savedPrefs.speed) ? savedPrefs.speed : 1,
  paused: Boolean(savedPrefs.paused),
  scaleMode: savedPrefs.scaleMode === 'realistic' ? 'realistic' : 'compressed',
  tiltMode: ['tilted', 'high', 'topdown'].includes(savedPrefs.tiltMode) ? savedPrefs.tiltMode : 'tilted',
  showOrbits: savedPrefs.showOrbits !== false,
  showLabels: savedPrefs.showLabels !== false,
  showMoons: savedPrefs.showMoons !== false,
  theme: savedPrefs.theme === 'day-sky' ? 'day-sky' : 'dark',
  journeyMode: isPhoneScreen,
  selectedId: null,
  tourActive: false,
  tourIndex: 0
};

let tourTimer = null;

// Core DOM elements
const canvas = document.getElementById('starfield-canvas');
const systemViewport = document.getElementById('system-viewport');
const journeyContainer = document.getElementById('journey-view');
const detailPanel = document.getElementById('detail-panel');
const tourBanner = document.getElementById('tour-banner');
const scaleReadout = document.getElementById('scale-readout');
const fpsBadge = document.getElementById('fps-badge');
const backOverviewBtn = document.getElementById('btn-back-overview');
const zoomSlider = document.getElementById('zoom-slider');
const zoomReadout = document.getElementById('zoom-readout');
const heroBadge = document.getElementById('hero-intro-pill');

// Pure 2D Canvas Solar System Engine with smooth video-like fly-in camera
const engine = new SolarCanvasEngine(canvas, {
  onFps: (fps) => {
    if (fpsBadge) fpsBadge.textContent = `${fps} FPS`;
  },
  onSelect: (id) => {
    stopTour();
    selectBody(id);
  },
  onBackgroundReset: () => returnToOrbitOverview(),
  onZoomChange: (zoom) => syncZoomUI(zoom)
});

// Sub-page Controllers
const compareCtrl = new CompareController(document.getElementById('compare-root'), {
  renderGlobeHtml,
  onInspectBody: (id) => {
    state.journeyMode = false;
    switchRoute('system', { resetView: false });
    selectBody(id);
  }
});
const quizCtrl = new QuizController(document.getElementById('quiz-root'));

function syncZoomUI(zoom = engine.targetCam.zoom) {
  const pct = Math.round(zoom * 100);
  if (zoomReadout) zoomReadout.textContent = `${pct}%`;
  if (zoomSlider) zoomSlider.value = String(Math.min(600, Math.max(25, pct)));
  if (scaleReadout) scaleReadout.textContent = engine.getScaleReadout();

  const isMoved =
    state.selectedId !== null ||
    engine.manualPan ||
    Math.abs(zoom - engine.getDefaultZoom()) > 0.06;
  backOverviewBtn?.classList.toggle('hidden', !isMoved);
  heroBadge?.classList.toggle('hidden', state.selectedId !== null || state.journeyMode);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  engine.setConfig({ theme: state.theme });
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = state.theme === 'dark' ? 'Day Sky' : 'Deep Space';
}

function syncEngine() {
  engine.setConfig({
    paused: state.paused,
    speed: state.speed,
    scaleMode: state.scaleMode,
    tiltMode: state.tiltMode,
    showOrbits: state.showOrbits,
    showLabels: state.showLabels,
    showMoons: state.showMoons,
    theme: state.theme,
    active: state.route === 'system' && !state.journeyMode
  });
  syncZoomUI();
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
    const labelMap = { tilted: 'Angle: Low 3D', high: 'Angle: Mid 3D', topdown: 'Angle: Top-Down' };
    tiltBtn.textContent = labelMap[state.tiltMode] || 'Angle: Low 3D';
    tiltBtn.classList.toggle('active', state.tiltMode !== 'tilted');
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

  document.querySelectorAll('#quick-jump-bar [data-jump]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.jump === state.selectedId);
  });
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

function selectBody(id) {
  const body = getBodyById(id);
  if (!body) return;
  state.selectedId = id;
  markVisited(id);
  document.body.classList.add('panel-open');

  // Smooth cinema fly-in zoom directly onto the Sun or any planet!
  if (state.route === 'system' && !state.journeyMode) {
    engine.focusBody(id);
  }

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
  syncEngine();
  if (state.journeyMode) renderJourney();
}

function closeDetail() {
  state.selectedId = null;
  document.body.classList.remove('panel-open');
  detailPanel.classList.remove('open');
  detailPanel.setAttribute('aria-hidden', 'true');
  syncToolbarLabels();
  syncEngine();
}

function returnToOrbitOverview() {
  stopTour();
  state.journeyMode = false;
  state.selectedId = null;
  document.body.classList.remove('panel-open');
  detailPanel.classList.remove('open');
  detailPanel.setAttribute('aria-hidden', 'true');
  engine.resetView();
  if (state.route !== 'system') {
    switchRoute('system', { resetView: false });
  } else {
    systemViewport.classList.remove('hidden');
    journeyContainer.classList.add('hidden');
    syncToolbarLabels();
    syncEngine();
  }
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
      document.body.classList.remove('panel-open');
      detailPanel.classList.remove('open');
      detailPanel.setAttribute('aria-hidden', 'true');
      engine.resetView();
    }
    systemViewport.classList.toggle('hidden', state.journeyMode);
    journeyContainer.classList.toggle('hidden', !state.journeyMode);
    if (state.journeyMode) renderJourney();
  } else {
    if (route === 'compare') compareCtrl.render();
    if (route === 'quiz') quizCtrl.render();
    if (route === 'lab') renderLabView(document.getElementById('lab-root'), { onInspect: selectBody });
  }
  syncToolbarLabels();
  syncEngine();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startTour() {
  state.tourActive = true;
  state.tourIndex = 0;
  if (state.route !== 'system' || state.journeyMode) {
    state.journeyMode = false;
    switchRoute('system', { resetView: false });
  }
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

function bindEvents() {
  document.querySelectorAll('#main-nav [data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTour();
      if (btn.dataset.route === 'system') returnToOrbitOverview();
      else switchRoute(btn.dataset.route);
    });
  });

  backOverviewBtn?.addEventListener('click', () => returnToOrbitOverview());
  document.querySelectorAll('[data-back-system]').forEach((btn) => {
    btn.addEventListener('click', () => returnToOrbitOverview());
  });

  document.getElementById('btn-play')?.addEventListener('click', () => {
    state.paused = !state.paused;
    updatePrefs({ paused: state.paused });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-speed')?.addEventListener('click', () => {
    const idx = SPEED_STEPS.indexOf(state.speed);
    state.speed = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    state.paused = false;
    updatePrefs({ speed: state.speed, paused: false });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-scale')?.addEventListener('click', () => {
    state.scaleMode = state.scaleMode === 'compressed' ? 'realistic' : 'compressed';
    updatePrefs({ scaleMode: state.scaleMode });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-tilt')?.addEventListener('click', () => {
    const cycle = ['tilted', 'high', 'topdown'];
    state.tiltMode = cycle[(cycle.indexOf(state.tiltMode) + 1) % cycle.length];
    updatePrefs({ tiltMode: state.tiltMode });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-orbits')?.addEventListener('click', () => {
    state.showOrbits = !state.showOrbits;
    updatePrefs({ showOrbits: state.showOrbits });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-labels')?.addEventListener('click', () => {
    state.showLabels = !state.showLabels;
    updatePrefs({ showLabels: state.showLabels });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-moons')?.addEventListener('click', () => {
    state.showMoons = !state.showMoons;
    updatePrefs({ showMoons: state.showMoons });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-journey')?.addEventListener('click', () => {
    stopTour();
    state.journeyMode = !state.journeyMode;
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
    engine.setZoom(engine.targetCam.zoom * 1.28);
  });
  document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
    engine.setZoom(engine.targetCam.zoom / 1.28);
  });
  zoomSlider?.addEventListener('input', (e) => {
    engine.setZoom(Number(e.target.value) / 100);
  });
  document.getElementById('btn-reset')?.addEventListener('click', () => returnToOrbitOverview());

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
      engine.setZoom(engine.targetCam.zoom * 1.28);
    } else if ((e.key === '-' || e.key === '_') && state.route === 'system' && !state.journeyMode) {
      engine.setZoom(engine.targetCam.zoom / 1.28);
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
}

// Init
applyTheme();
buildQuickJumpBar();
syncToolbarLabels();
bindEvents();
switchRoute('system');
engine.start();
