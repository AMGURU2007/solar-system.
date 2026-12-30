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

const savedPrefs = getPrefs();
const isSmallScreen = window.innerWidth <= 768;

const state = {
  route: 'system', // 'system' | 'compare' | 'quiz' | 'lab' | 'about'
  speed: SPEED_STEPS.includes(savedPrefs.speed) ? savedPrefs.speed : 1,
  paused: Boolean(savedPrefs.paused),
  scaleMode: savedPrefs.scaleMode === 'realistic' ? 'realistic' : 'compressed',
  tiltMode: savedPrefs.tiltMode === 'topdown' ? 'topdown' : 'tilted',
  showOrbits: savedPrefs.showOrbits !== false,
  showLabels: savedPrefs.showLabels !== false,
  showMoons: savedPrefs.showMoons !== false,
  theme: savedPrefs.theme === 'day-sky' ? 'day-sky' : 'dark',
  journeyMode: isSmallScreen ? true : savedPrefs.viewMode === 'journey',
  zoom: 1,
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
}

function renderJourney() {
  renderJourneyView(journeyContainer, {
    visitedIds: getVisitedIds(),
    onSelect: (id) => {
      stopTour();
      selectBody(id);
    }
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
      if (state.route !== 'system') switchRoute('system');
      selectBody(btn.dataset.jump);
    });
  });
}

function selectBody(id) {
  const body = getBodyById(id);
  if (!body) return;
  state.selectedId = id;
  markVisited(id);
  document.body.classList.add('panel-open');

  renderDetailPanel(detailPanel, body, {
    onClose: closeDetail,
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
  renderOrrery();
  if (state.journeyMode) renderJourney();
}

function closeDetail() {
  state.selectedId = null;
  document.body.classList.remove('panel-open');
  detailPanel.classList.remove('open');
  detailPanel.setAttribute('aria-hidden', 'true');
  renderOrrery();
}

function cycleBody(dir) {
  const idx = state.selectedId ? CELESTIAL_BODIES.findIndex((b) => b.id === state.selectedId) : -1;
  const next = (idx + dir + CELESTIAL_BODIES.length) % CELESTIAL_BODIES.length;
  selectBody(CELESTIAL_BODIES[next].id);
}

function switchRoute(route) {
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
    systemViewport.classList.toggle('hidden', state.journeyMode);
    journeyContainer.classList.toggle('hidden', !state.journeyMode);
    if (state.journeyMode) renderJourney();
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

function bindEvents() {
  document.querySelectorAll('#main-nav [data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTour();
      switchRoute(btn.dataset.route);
    });
  });

  document.getElementById('btn-play')?.addEventListener('click', () => {
    state.paused = !state.paused;
    updatePrefs({ paused: state.paused });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-speed')?.addEventListener('click', () => {
    const idx = SPEED_STEPS.indexOf(state.speed);
    state.speed = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    state.paused = false;
    updatePrefs({ speed: state.speed, paused: false });
    syncToolbarLabels();
    renderOrrery();
  });

  document.getElementById('btn-scale')?.addEventListener('click', () => {
    state.scaleMode = state.scaleMode === 'compressed' ? 'realistic' : 'compressed';
    state.zoom = state.scaleMode === 'realistic' ? 0.55 : 1;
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
    switchRoute('system');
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
    state.zoom = Math.min(2.2, Number((state.zoom + 0.18).toFixed(2)));
    renderOrrery();
  });
  document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
    state.zoom = Math.max(0.32, Number((state.zoom - 0.18).toFixed(2)));
    renderOrrery();
  });
  document.getElementById('btn-reset')?.addEventListener('click', () => {
    stopTour();
    state.zoom = state.scaleMode === 'realistic' ? 0.55 : 1;
    closeDetail();
    renderOrrery();
  });

  // Smooth wheel zoom inside system viewport (Ctrl/Alt free, gentle bounds)
  systemViewport?.addEventListener(
    'wheel',
    (e) => {
      if (state.route !== 'system' || state.journeyMode) return;
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      state.zoom = Math.min(2.2, Math.max(0.32, Number((state.zoom + delta).toFixed(2))));
      renderOrrery();
    },
    { passive: false }
  );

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

    if (e.key === 'Escape') {
      stopTour();
      if (state.selectedId) closeDetail();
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
