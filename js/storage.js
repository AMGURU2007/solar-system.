/**
 * Safe LocalStorage wrapper for Solar System Explorer.
 * Handles private browsing, storage quota errors, and corrupted JSON cleanly.
 */

const STORAGE_KEY = 'solar-system-explorer-v2';

const DEFAULT_STATE = {
  prefs: {
    speed: 1,
    paused: false,
    scaleMode: 'compressed', // 'compressed' | 'realistic'
    tiltMode: 'tilted',      // 'tilted' | 'topdown'
    showOrbits: true,
    showLabels: true,
    showMoons: true,
    theme: 'dark',           // 'dark' | 'day-sky'
    viewMode: 'system',      // 'system' | 'journey'
    lastVisitedId: null
  },
  visitedIds: [],
  bookmarks: [],
  compareIds: ['earth', 'mars', 'jupiter', 'saturn'],
  quizStats: {
    bestScore: 0,
    bestPct: 0,
    bestStreak: 0,
    attempts: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    lastResult: null
  }
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      prefs: { ...DEFAULT_STATE.prefs, ...(parsed.prefs || {}) },
      visitedIds: Array.isArray(parsed.visitedIds) ? parsed.visitedIds : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      compareIds: Array.isArray(parsed.compareIds) && parsed.compareIds.length
        ? parsed.compareIds.slice(0, 4)
        : [...DEFAULT_STATE.compareIds],
      quizStats: { ...DEFAULT_STATE.quizStats, ...(parsed.quizStats || {}) }
    };
  } catch {
    return deepClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode restrictions safely.
  }
}

export function getPrefs() {
  return loadState().prefs;
}

export function updatePrefs(patch) {
  const state = loadState();
  state.prefs = { ...state.prefs, ...patch };
  saveState(state);
  return state.prefs;
}

export function getVisitedIds() {
  return loadState().visitedIds;
}

export function markVisited(id) {
  const state = loadState();
  if (!state.visitedIds.includes(id)) {
    state.visitedIds.push(id);
  }
  state.prefs.lastVisitedId = id;
  saveState(state);
  return state.visitedIds;
}

export function getBookmarks() {
  return loadState().bookmarks;
}

export function toggleBookmark(factKey) {
  const state = loadState();
  const idx = state.bookmarks.indexOf(factKey);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
  } else {
    state.bookmarks.push(factKey);
  }
  saveState(state);
  return state.bookmarks;
}

export function getCompareIds() {
  return loadState().compareIds;
}

export function saveCompareIds(ids) {
  const state = loadState();
  state.compareIds = Array.from(new Set(ids)).slice(0, 4);
  saveState(state);
  return state.compareIds;
}

export function getQuizStats() {
  return loadState().quizStats;
}

export function recordQuizResult(score, total, bestStreakInRun) {
  const state = loadState();
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const s = state.quizStats;
  s.attempts += 1;
  s.totalCorrect += score;
  s.totalAnswered += total;
  if (pct > s.bestPct || (pct === s.bestPct && score > s.bestScore)) {
    s.bestPct = pct;
    s.bestScore = score;
  }
  if (bestStreakInRun > s.bestStreak) {
    s.bestStreak = bestStreakInRun;
  }
  s.lastResult = { score, total, pct, date: new Date().toISOString() };
  saveState(state);
  return s;
}

export function resetAllStorage() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors.
  }
  return deepClone(DEFAULT_STATE);
}
