/* ==========================================================================
   SOLAR SYSTEM EXPLORER — LocalStorage Persistence Wrapper
   Safely persists quiz scores, bookmarks, last visited planet, scale mode,
   and 3D UI preferences across browser reloads.
   ========================================================================== */

const STORAGE_KEY = 'solar_system_explorer_v1';

const DEFAULT_STATE = {
  bestQuizScore: null, // { percent, correct, total, date }
  quizAttempts: 0,
  lastVisitedPlanet: 'saturn',
  bookmarkedFacts: [],
  uiPrefs: {
    showOrbits: true,
    showLabels: true,
    showBelt: true,
    showAtmosphere: true,
    simSpeed: 1,
    scaleMode: 'illustrative' // 'illustrative' | 'scientific'
  }
};

function readRaw() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      uiPrefs: {
        ...DEFAULT_STATE.uiPrefs,
        ...(parsed.uiPrefs || {})
      },
      bookmarkedFacts: Array.isArray(parsed.bookmarkedFacts) ? parsed.bookmarkedFacts : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function writeRaw(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore quota / private mode failures
  }
}

export const Storage = {
  getState() {
    return readRaw();
  },

  getPrefs() {
    return readRaw().uiPrefs;
  },

  updatePrefs(partial) {
    const state = readRaw();
    state.uiPrefs = { ...state.uiPrefs, ...partial };
    writeRaw(state);
    return state.uiPrefs;
  },

  getScaleMode() {
    return readRaw().uiPrefs.scaleMode || 'illustrative';
  },

  setScaleMode(mode) {
    const clean = mode === 'scientific' ? 'scientific' : 'illustrative';
    return this.updatePrefs({ scaleMode: clean }).scaleMode;
  },

  getLastPlanet() {
    return readRaw().lastVisitedPlanet || 'saturn';
  },

  setLastPlanet(planetId) {
    const state = readRaw();
    state.lastVisitedPlanet = planetId;
    writeRaw(state);
  },

  getQuizStats() {
    const state = readRaw();
    return {
      bestScore: state.bestQuizScore,
      attempts: state.quizAttempts || 0
    };
  },

  recordQuizResult(correct, total) {
    const state = readRaw();
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    state.quizAttempts = (state.quizAttempts || 0) + 1;

    const prevBest = state.bestQuizScore ? state.bestQuizScore.percent : -1;
    let isNewRecord = false;
    if (percent > prevBest || (percent === prevBest && total > (state.bestQuizScore?.total || 0))) {
      state.bestQuizScore = {
        percent,
        correct,
        total,
        date: new Date().toISOString()
      };
      isNewRecord = true;
    }

    writeRaw(state);
    return { ...state.bestQuizScore, attempts: state.quizAttempts, isNewRecord, currentPercent: percent };
  },

  getBookmarks() {
    return readRaw().bookmarkedFacts;
  },

  toggleBookmark(factId) {
    const state = readRaw();
    const idx = state.bookmarkedFacts.indexOf(factId);
    let saved = false;
    if (idx === -1) {
      state.bookmarkedFacts.push(factId);
      saved = true;
    } else {
      state.bookmarkedFacts.splice(idx, 1);
      saved = false;
    }
    writeRaw(state);
    return { saved, bookmarks: state.bookmarkedFacts };
  }
};
