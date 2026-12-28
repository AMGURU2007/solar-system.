/* ==========================================================================
   SOLAR SYSTEM EXPLORER — Space Quiz MCQ Engine
   Loads data/quiz.json, handles shuffling, progress bar, instant feedback,
   keyboard shortcuts (1-4, Enter), SVG score ring, review & LocalStorage.
   ========================================================================== */

import { Storage } from './storage.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getRankTitle(pct) {
  if (pct >= 90) return 'Chief Astrophysicist';
  if (pct >= 75) return 'Mission Commander';
  if (pct >= 55) return 'Flight Engineer';
  if (pct >= 35) return 'Orbital Pilot';
  return 'Space Cadet';
}

export class QuizEngine {
  constructor() {
    this.allQuestions = [];
    this.activeQuestions = [];
    this.selectedCount = 10;
    this.currentIndex = 0;
    this.score = 0;
    this.answered = false;
    this.answersLog = [];
    this.isActive = false;

    this.startCard = document.getElementById('quiz-start-card');
    this.playCard = document.getElementById('quiz-play-card');
    this.resultCard = document.getElementById('quiz-result-card');
    this.optionsGrid = document.getElementById('quiz-options-grid');
    this.feedbackBox = document.getElementById('quiz-feedback-box');
    this.nextBtn = document.getElementById('btn-next-question');
  }

  async init() {
    try {
      const res = await fetch('./data/quiz.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      this.allQuestions = data.questions || [];
      document.getElementById('quiz-bank-count').textContent = String(this.allQuestions.length);
    } catch (err) {
      console.error('Failed to load quiz.json:', err);
      this.allQuestions = [];
    }

    this.bindUI();
    this.refreshStoredStats();
  }

  bindUI() {
    document.querySelectorAll('.quiz-len-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedCount = parseInt(btn.dataset.qcount, 10) || 10;
        document.querySelectorAll('.quiz-len-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    document.getElementById('btn-start-quiz')?.addEventListener('click', () => this.start());
    document.getElementById('btn-restart-quiz')?.addEventListener('click', () => this.start());
    document.getElementById('btn-quit-quiz')?.addEventListener('click', () => this.showStart());
    this.nextBtn?.addEventListener('click', () => this.next());

    window.addEventListener('keydown', (e) => {
      if (!this.isActive) return;
      if (this.playCard.classList.contains('d-none')) return;

      if (!this.answered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        this.selectOption(idx);
      } else if (this.answered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.next();
      }
    });
  }

  setViewVisible(visible) {
    this.isActive = visible;
    if (visible) this.refreshStoredStats();
  }

  refreshStoredStats() {
    const { bestScore, attempts } = Storage.getQuizStats();
    const bestText = bestScore ? `${bestScore.percent}% (${bestScore.correct}/${bestScore.total})` : '—';
    const headerBest = document.getElementById('quiz-header-best');
    const bestDisplay = document.getElementById('quiz-best-display');
    const attemptsDisplay = document.getElementById('quiz-attempts-display');
    if (headerBest) headerBest.textContent = bestText;
    if (bestDisplay) bestDisplay.textContent = bestScore ? `${bestScore.percent}%` : '0%';
    if (attemptsDisplay) attemptsDisplay.textContent = String(attempts);
  }

  showStart() {
    this.startCard.classList.remove('d-none');
    this.playCard.classList.add('d-none');
    this.resultCard.classList.add('d-none');
    this.refreshStoredStats();
  }

  start() {
    if (!this.allQuestions.length) return;
    const count = Math.min(this.selectedCount, this.allQuestions.length);
    this.activeQuestions = shuffle(this.allQuestions).slice(0, count);
    this.currentIndex = 0;
    this.score = 0;
    this.answersLog = [];

    this.startCard.classList.add('d-none');
    this.resultCard.classList.add('d-none');
    this.playCard.classList.remove('d-none');
    this.renderQuestion();
  }

  renderQuestion() {
    const q = this.activeQuestions[this.currentIndex];
    this.answered = false;
    const total = this.activeQuestions.length;

    document.getElementById('quiz-q-counter').textContent = `Question ${this.currentIndex + 1} of ${total}`;
    document.getElementById('quiz-q-category').textContent = q.category;
    document.getElementById('quiz-q-difficulty').textContent = q.difficulty;
    document.getElementById('quiz-live-score').textContent = `Score: ${this.score}`;
    document.getElementById('quiz-progress-bar').style.width = `${((this.currentIndex + 1) / total) * 100}%`;
    document.getElementById('quiz-question-text').textContent = q.question;

    this.feedbackBox.classList.add('d-none');
    this.feedbackBox.classList.remove('correct', 'wrong');
    this.nextBtn.disabled = true;
    this.nextBtn.textContent = this.currentIndex === total - 1 ? 'View Final Score' : 'Next Question';

    const keys = ['1', '2', '3', '4'];
    this.optionsGrid.innerHTML = q.options
      .map(
        (opt, i) => `
        <button type="button" class="quiz-option-btn" data-opt-idx="${i}">
          <span class="quiz-opt-key">${keys[i]}</span>
          <span>${opt}</span>
        </button>`
      )
      .join('');

    this.optionsGrid.querySelectorAll('[data-opt-idx]').forEach((btn) => {
      btn.addEventListener('click', () => this.selectOption(parseInt(btn.dataset.optIdx, 10)));
    });
  }

  selectOption(index) {
    if (this.answered) return;
    const q = this.activeQuestions[this.currentIndex];
    if (index < 0 || index >= q.options.length) return;

    this.answered = true;
    const isCorrect = index === q.answerIndex;
    if (isCorrect) this.score += 1;

    this.answersLog.push({
      question: q.question,
      chosen: q.options[index],
      correctAnswer: q.options[q.answerIndex],
      isCorrect,
      explanation: q.explanation
    });

    const buttons = this.optionsGrid.querySelectorAll('[data-opt-idx]');
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answerIndex) btn.classList.add('is-correct');
      else if (i === index && !isCorrect) btn.classList.add('is-wrong');
    });

    document.getElementById('quiz-live-score').textContent = `Score: ${this.score}`;
    const heading = document.getElementById('quiz-feedback-heading');
    heading.textContent = isCorrect ? 'Correct! Great cosmic intuition.' : `Not quite — Correct answer: ${q.options[q.answerIndex]}`;
    heading.style.color = isCorrect ? '#34d399' : '#fb7185';
    document.getElementById('quiz-feedback-explanation').textContent = q.explanation;
    this.feedbackBox.classList.add(isCorrect ? 'correct' : 'wrong');
    this.feedbackBox.classList.remove('d-none');

    this.nextBtn.disabled = false;
  }

  next() {
    if (this.currentIndex < this.activeQuestions.length - 1) {
      this.currentIndex += 1;
      this.renderQuestion();
    } else {
      this.finish();
    }
  }

  finish() {
    const total = this.activeQuestions.length;
    const result = Storage.recordQuizResult(this.score, total);
    this.refreshStoredStats();

    this.playCard.classList.add('d-none');
    this.resultCard.classList.remove('d-none');

    document.getElementById('quiz-final-percent').textContent = `${result.currentPercent}%`;
    document.getElementById('quiz-final-fraction').textContent = `${this.score} / ${total}`;
    document.getElementById('quiz-rank-badge').textContent = getRankTitle(result.currentPercent);
    document.getElementById('quiz-result-title').textContent = result.isNewRecord
      ? 'New Personal Best!'
      : 'Mission Complete!';
    document.getElementById('quiz-result-subtitle').textContent =
      result.currentPercent >= 75
        ? 'Outstanding command of Solar System science and orbital mechanics.'
        : 'Solid attempt! Explore the Planet Details and Orbit Lab to boost your next run.';

    // Animate SVG score ring
    const arc = document.getElementById('quiz-score-arc');
    if (arc) {
      const circumference = 326.7;
      arc.style.strokeDashoffset = String(circumference);
      arc.style.stroke = result.currentPercent >= 75 ? '#10b981' : result.currentPercent >= 45 ? '#38bdf8' : '#f59e0b';
      requestAnimationFrame(() => {
        arc.style.strokeDashoffset = String(circumference * (1 - result.currentPercent / 100));
      });
    }

    // Answer review list
    document.getElementById('quiz-review-list').innerHTML = this.answersLog
      .map(
        (item, i) => `
        <div class="review-item ${item.isCorrect ? 'ok' : 'no'}">
          <div class="small fw-semibold mb-1">${i + 1}. ${item.question}</div>
          <div class="small ${item.isCorrect ? 'text-success' : 'text-danger'} mb-1">
            Your answer: ${item.chosen}
            ${item.isCorrect ? '' : ` · Correct: <span class="text-light">${item.correctAnswer}</span>`}
          </div>
          <div class="small text-slate">${item.explanation}</div>
        </div>`
      )
      .join('');
  }
}
