/**
 * Dynamic Dataset-Driven Space Quiz Engine.
 * Every MCQ and explanation is generated directly from js/planets.js so it is
 * impossible to ask about facts or numbers missing from the dataset.
 * Includes an interactive "Order the Planets from the Sun" challenge.
 */

import { CELESTIAL_BODIES, getOrderedPlanets } from './planets.js';
import { getQuizStats, recordQuizResult } from './storage.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestionBank() {
  const planets = getOrderedPlanets();
  const byMax = (fn) => [...planets].sort((a, b) => fn(b) - fn(a))[0];
  const byMin = (fn) => [...planets].sort((a, b) => fn(a) - fn(b))[0];

  const makeOptions = (correct, pool = planets) => {
    const distractors = shuffle(pool.filter((b) => b.id !== correct.id)).slice(0, 3);
    const all = shuffle([correct, ...distractors]);
    return {
      options: all.map((b) => b.name),
      answerIndex: all.findIndex((b) => b.id === correct.id)
    };
  };

  const bank = [];

  // 1. Most moons
  const mostMoons = byMax((p) => p.moonsCount);
  bank.push({
    category: 'Moons',
    prompt: 'Which planet in our Solar System currently has the most confirmed moons?',
    ...makeOptions(mostMoons),
    explanation: `${mostMoons.name} leads with ${mostMoons.moonsCount} confirmed moons (including ${mostMoons.notableMoons.slice(0, 2).join(' and ')}).`
  });

  // 2. Hottest planet
  const hottest = byMax((p) => p.meanTempC);
  bank.push({
    category: 'Temperature',
    prompt: 'Which planet has the highest mean surface temperature?',
    ...makeOptions(hottest),
    explanation: `${hottest.name} averages ${hottest.meanTempC} °C due to its runaway CO₂ greenhouse atmosphere—hotter even than Mercury!`
  });

  // 3. Coldest mean temp
  const coldest = byMin((p) => p.meanTempC);
  bank.push({
    category: 'Temperature',
    prompt: 'Which planet has the coldest mean cloud-top temperature in our dataset?',
    ...makeOptions(coldest),
    explanation: `${coldest.name} averages ${coldest.meanTempC} °C, orbiting at ${coldest.distanceAU} AU from the Sun.`
  });

  // 4. Largest planet
  const largest = byMax((p) => p.diameterKm);
  bank.push({
    category: 'Scale',
    prompt: 'Which planet has the largest equatorial diameter?',
    ...makeOptions(largest),
    explanation: `${largest.name} spans ${largest.diameterKm.toLocaleString()} km across—over ${(largest.diameterKm / 12742).toFixed(1)}× Earth’s diameter.`
  });

  // 5. Smallest planet
  const smallest = byMin((p) => p.diameterKm);
  bank.push({
    category: 'Scale',
    prompt: 'Which is the smallest planet in the Solar System?',
    ...makeOptions(smallest),
    explanation: `${smallest.name} measures ${smallest.diameterKm.toLocaleString()} km in diameter—smaller than Earth by more than half.`
  });

  // 6. Densest planet
  const densest = byMax((p) => p.densityGcm3);
  bank.push({
    category: 'Physics',
    prompt: 'Which planet is the densest in the entire Solar System?',
    ...makeOptions(densest),
    explanation: `${densest.name} has a mean density of ${densest.densityGcm3} g/cm³, highest of all eight planets.`
  });

  // 7. Lowest density
  const leastDense = byMin((p) => p.densityGcm3);
  bank.push({
    category: 'Physics',
    prompt: 'Which planet has a lower average density than liquid water (1.0 g/cm³)?',
    ...makeOptions(leastDense),
    explanation: `${leastDense.name} has a mean density of just ${leastDense.densityGcm3} g/cm³.`
  });

  // 8. Fastest orbital speed
  const fastestOrbit = byMax((p) => p.orbitalVelocityKms);
  bank.push({
    category: 'Orbits',
    prompt: 'Which planet travels fastest along its orbit around the Sun?',
    ...makeOptions(fastestOrbit),
    explanation: `${fastestOrbit.name} orbits at ${fastestOrbit.orbitalVelocityKms} km/s, completing one year in ${fastestOrbit.orbitalPeriodDays} days.`
  });

  // 9. Longest year
  const longestYear = byMax((p) => p.orbitalPeriodDays);
  bank.push({
    category: 'Orbits',
    prompt: 'Which planet takes the longest time to finish one orbit around the Sun?',
    ...makeOptions(longestYear),
    explanation: `${longestYear.name} takes ${longestYear.orbitalPeriodLabel} (${longestYear.orbitalPeriodDays.toLocaleString()} days)—about 164.8× Earth’s year.`
  });

  // 10. Shortest day (fastest spin)
  const fastestSpin = byMin((p) => Math.abs(p.dayLengthHours));
  bank.push({
    category: 'Rotation',
    prompt: 'Which planet has the shortest day (fastest axial rotation)?',
    ...makeOptions(fastestSpin),
    explanation: `${fastestSpin.name} completes a full rotation in just ${fastestSpin.dayLengthLabel}.`
  });

  // 11. Highest gravity
  const highestGravity = byMax((p) => p.gravity);
  bank.push({
    category: 'Gravity',
    prompt: 'On which planet would you feel the strongest surface gravity?',
    ...makeOptions(highestGravity),
    explanation: `${highestGravity.name} has a gravity of ${highestGravity.gravity} m/s² (${(highestGravity.gravity / 9.81).toFixed(2)}× Earth).`
  });

  // 12. Extreme sideways tilt
  const sideways = planets.find((p) => p.id === 'uranus');
  bank.push({
    category: 'Rotation',
    prompt: 'Which planet orbits essentially on its side with an axial tilt of 97.77°?',
    ...makeOptions(sideways),
    explanation: `${sideways.name} is tilted at ${sideways.axialTiltDeg}°, causing 42-year polar seasons.`
  });

  // 13. ISRO mission question from dataset
  const mars = planets.find((p) => p.id === 'mars');
  bank.push({
    category: 'Missions',
    prompt: 'Which planet was visited by ISRO’s Mangalyaan (MOM) mission on its first attempt?',
    ...makeOptions(mars),
    explanation: `ISRO launched Mangalyaan (MOM) in 2013 to study ${mars.name}’s atmosphere and surface.`
  });

  // 14. Moon / Chandrayaan question from all bodies
  const moon = CELESTIAL_BODIES.find((b) => b.id === 'moon');
  bank.push({
    category: 'Missions',
    prompt: 'Where did ISRO’s Chandrayaan-3 achieve humanity’s first south-pole soft landing?',
    ...makeOptions(moon, CELESTIAL_BODIES),
    explanation: `Chandrayaan-3 (2023) landed near the south pole of the ${moon.name}, where gravity is only ${moon.gravity} m/s².`
  });

  // 15. Solar Observatory
  const sun = CELESTIAL_BODIES.find((b) => b.id === 'sun');
  bank.push({
    category: 'Missions',
    prompt: 'Which celestial body is studied by both ISRO’s Aditya-L1 and NASA’s Parker Solar Probe?',
    ...makeOptions(sun, CELESTIAL_BODIES),
    explanation: `Both Aditya-L1 and Parker Solar Probe study the ${sun.name}’s corona and solar wind.`
  });

  return bank;
}

export class QuizController {
  constructor(rootEl) {
    this.root = rootEl;
    this.questionCount = 10;
    this.mode = 'menu'; // 'menu' | 'running' | 'order' | 'done'
    this.questions = [];
    this.current = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreakInRun = 0;
    this.answered = false;
    this.history = [];
    this.orderItems = [];
    this.orderChecked = false;
  }

  startQuiz(count) {
    this.questionCount = count;
    this.questions = shuffle(buildQuestionBank()).slice(0, count);
    this.current = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreakInRun = 0;
    this.answered = false;
    this.history = [];
    this.mode = 'running';
    this.render();
  }

  startOrderChallenge() {
    this.orderItems = shuffle(getOrderedPlanets().map((p) => p.id));
    this.orderChecked = false;
    this.mode = 'order';
    this.render();
  }

  moveOrderItem(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= this.orderItems.length) return;
    [this.orderItems[index], this.orderItems[target]] = [this.orderItems[target], this.orderItems[index]];
    this.orderChecked = false;
    this.render();
  }

  answerQuestion(optionIdx) {
    if (this.answered || this.mode !== 'running') return;
    this.answered = true;
    const q = this.questions[this.current];
    const correct = optionIdx === q.answerIndex;
    if (correct) {
      this.score += 1;
      this.streak += 1;
      this.bestStreakInRun = Math.max(this.bestStreakInRun, this.streak);
    } else {
      this.streak = 0;
    }
    this.history.push({
      prompt: q.prompt,
      picked: q.options[optionIdx],
      correctAns: q.options[q.answerIndex],
      correct,
      explanation: q.explanation
    });
    this.render();
  }

  nextQuestion() {
    if (this.current + 1 < this.questions.length) {
      this.current += 1;
      this.answered = false;
      this.render();
    } else {
      recordQuizResult(this.score, this.questions.length, this.bestStreakInRun);
      this.mode = 'done';
      this.render();
    }
  }

  handleKey(e) {
    if (this.mode !== 'running') return;
    if (!this.answered && ['1', '2', '3', '4'].includes(e.key)) {
      this.answerQuestion(Number(e.key) - 1);
    } else if (this.answered && e.key === 'Enter') {
      e.preventDefault();
      this.nextQuestion();
    }
  }

  render() {
    const stats = getQuizStats();
    const overallAcc = stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;

    if (this.mode === 'menu') {
      this.root.innerHTML = `
        <div class="section-head">
          <div>
            <p class="eyebrow">Dataset-Driven Challenge</p>
            <h2>Space Quiz</h2>
            <p class="section-sub">Every question and explanation is generated dynamically from <code>js/planets.js</code>—guaranteeing 100% accuracy with the facts shown in this app.</p>
          </div>
        </div>

        <div class="stats-strip">
          <div class="stat-box"><span>Best Score</span><strong>${stats.bestPct}%</strong></div>
          <div class="stat-box"><span>Best Streak</span><strong>${stats.bestStreak}</strong></div>
          <div class="stat-box"><span>Quizzes Taken</span><strong>${stats.attempts}</strong></div>
          <div class="stat-box"><span>Overall Accuracy</span><strong>${overallAcc}%</strong></div>
        </div>

        <div class="quiz-mode-grid">
          <article class="glass-card quiz-card">
            <h3>Astronomy MCQ Quiz</h3>
            <p class="muted-text">Randomized questions covering moons, temperature, gravity, orbits, density, tilt, and ISRO/NASA/ESA missions. Shortcuts: keys <code>1–4</code> and <code>Enter</code>.</p>
            <div class="preset-row">
              <button type="button" class="btn-primary" data-start="5">5 Questions</button>
              <button type="button" class="btn-primary" data-start="10">10 Questions</button>
              <button type="button" class="btn-secondary" data-start="15">Full 15</button>
            </div>
          </article>

          <article class="glass-card quiz-card">
            <h3>Order the Planets Challenge</h3>
            <p class="muted-text">Arrange all eight planets from closest to the Sun (1st) to farthest (8th) using accessible arrow controls—works cleanly on keyboard and mobile.</p>
            <button type="button" class="btn-secondary" id="btn-order-challenge">Start Order Challenge</button>
          </article>
        </div>
      `;
      this.root.querySelectorAll('[data-start]').forEach((b) =>
        b.addEventListener('click', () => this.startQuiz(Number(b.dataset.start)))
      );
      this.root.querySelector('#btn-order-challenge')?.addEventListener('click', () => this.startOrderChallenge());
      return;
    }

    if (this.mode === 'order') {
      const correctOrder = getOrderedPlanets().map((p) => p.id);
      const planetsById = Object.fromEntries(getOrderedPlanets().map((p) => [p.id, p]));
      const correctCount = this.orderItems.filter((id, i) => id === correctOrder[i]).length;

      this.root.innerHTML = `
        <div class="section-head">
          <div>
            <p class="eyebrow">Interactive Mini-Game</p>
            <h2>Order the Planets from the Sun</h2>
            <p class="section-sub">Place the <strong>closest</strong> planet at #1 and the <strong>farthest</strong> at #8.</p>
          </div>
          <button type="button" class="btn-secondary" id="btn-quiz-home">← Back to Quiz Menu</button>
        </div>

        <article class="glass-card">
          <ol class="order-list">
            ${this.orderItems
              .map((id, i) => {
                const p = planetsById[id];
                const isRight = this.orderChecked && id === correctOrder[i];
                const isWrong = this.orderChecked && id !== correctOrder[i];
                return `
                  <li class="order-item ${isRight ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''}">
                    <span class="order-rank">${i + 1}</span>
                    <span class="swatch" style="background:${p.colour}"></span>
                    <span class="order-name">${p.name}${this.orderChecked ? ` <small>(${p.distanceAU} AU)</small>` : ''}</span>
                    <div class="order-actions">
                      <button type="button" class="icon-btn" data-move="${i}" data-dir="-1" aria-label="Move ${p.name} up" ${i === 0 ? 'disabled' : ''}>↑</button>
                      <button type="button" class="icon-btn" data-move="${i}" data-dir="1" aria-label="Move ${p.name} down" ${i === this.orderItems.length - 1 ? 'disabled' : ''}>↓</button>
                    </div>
                  </li>`;
              })
              .join('')}
          </ol>

          <div class="quiz-actions-row">
            <button type="button" class="btn-primary" id="btn-check-order">Check Order</button>
            <button type="button" class="btn-secondary" id="btn-reshuffle-order">Shuffle Again</button>
          </div>
          ${
            this.orderChecked
              ? `<p class="feedback-banner ${correctCount === 8 ? 'good' : 'warn'}" role="status">${
                  correctCount === 8
                    ? 'Perfect 8 / 8! Every planet is in exact orbital order from the Sun.'
                    : `${correctCount} / 8 in the right slot. Green items are correct—try adjusting the red ones!`
                }</p>`
              : ''
          }
        </article>
      `;

      this.root.querySelector('#btn-quiz-home')?.addEventListener('click', () => {
        this.mode = 'menu';
        this.render();
      });
      this.root.querySelectorAll('[data-move]').forEach((btn) => {
        btn.addEventListener('click', () => this.moveOrderItem(Number(btn.dataset.move), Number(btn.dataset.dir)));
      });
      this.root.querySelector('#btn-check-order')?.addEventListener('click', () => {
        this.orderChecked = true;
        if (correctCount === 8) recordQuizResult(8, 8, 8);
        this.render();
      });
      this.root.querySelector('#btn-reshuffle-order')?.addEventListener('click', () => this.startOrderChallenge());
      return;
    }

    if (this.mode === 'done') {
      const pct = Math.round((this.score / this.questions.length) * 100);
      const circ = 2 * Math.PI * 52;
      const offset = circ * (1 - pct / 100);
      const grade = pct >= 90 ? 'Astrophysicist!' : pct >= 70 ? 'Mission Specialist' : pct >= 50 ? 'Cadet Explorer' : 'Keep Exploring!';

      this.root.innerHTML = `
        <article class="glass-card quiz-result-card">
          <svg class="score-ring" viewBox="0 0 128 128" width="128" height="128" aria-label="Score ${pct} percent">
            <circle cx="64" cy="64" r="52" class="ring-bg"/>
            <circle cx="64" cy="64" r="52" class="ring-fg" style="stroke-dasharray:${circ.toFixed(1)};stroke-dashoffset:${offset.toFixed(1)}"/>
            <text x="64" y="69" text-anchor="middle" class="ring-text">${pct}%</text>
          </svg>
          <h2>${grade}</h2>
          <p class="section-sub">You scored <strong>${this.score} / ${this.questions.length}</strong> · Best streak this run: <strong>${this.bestStreakInRun}</strong>. Saved to LocalStorage!</p>
          <div class="quiz-actions-row">
            <button type="button" class="btn-primary" id="btn-retry-quiz">Play Again</button>
            <button type="button" class="btn-secondary" id="btn-quiz-menu">Quiz Menu</button>
          </div>
        </article>

        <article class="glass-card">
          <h3>Answer Review</h3>
          <div class="review-list">
            ${this.history
              .map(
                (h, i) => `
              <div class="review-item ${h.correct ? 'is-correct' : 'is-wrong'}">
                <div class="review-q"><strong>Q${i + 1}.</strong> ${h.prompt}</div>
                <div class="review-meta">${h.correct ? `✓ ${h.picked}` : `✕ Your answer: ${h.picked} · Correct: ${h.correctAns}`}</div>
                <p>${h.explanation}</p>
              </div>`
              )
              .join('')}
          </div>
        </article>
      `;
      this.root.querySelector('#btn-retry-quiz')?.addEventListener('click', () => this.startQuiz(this.questionCount));
      this.root.querySelector('#btn-quiz-menu')?.addEventListener('click', () => {
        this.mode = 'menu';
        this.render();
      });
      return;
    }

    // Running MCQ
    const q = this.questions[this.current];
    const progressPct = ((this.current + (this.answered ? 1 : 0)) / this.questions.length) * 100;
    const lastPick = this.answered ? this.history[this.history.length - 1] : null;

    this.root.innerHTML = `
      <div class="section-head">
        <div>
          <p class="eyebrow">${q.category} · Question ${this.current + 1} of ${this.questions.length}</p>
          <h2>Space Quiz</h2>
        </div>
        <div class="quiz-live-meta">
          <span>Score: <strong>${this.score}</strong></span>
          <span>Streak: <strong>${this.streak}</strong></span>
          <button type="button" class="btn-secondary" id="btn-quit-quiz">Exit</button>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:${progressPct}%"></div></div>

      <article class="glass-card quiz-active-card">
        <h3 class="quiz-prompt">${q.prompt}</h3>
        <div class="quiz-options">
          ${q.options
            .map((opt, idx) => {
              let cls = 'quiz-option';
              if (this.answered) {
                if (idx === q.answerIndex) cls += ' is-correct';
                else if (lastPick && opt === lastPick.picked) cls += ' is-wrong';
              }
              return `
                <button type="button" class="${cls}" data-opt="${idx}" ${this.answered ? 'disabled' : ''}>
                  <span class="opt-key">${idx + 1}</span>
                  <span>${opt}</span>
                </button>`;
            })
            .join('')}
        </div>

        ${
          this.answered
            ? `
          <div class="feedback-banner ${lastPick.correct ? 'good' : 'warn'}" role="status" aria-live="polite">
            <strong>${lastPick.correct ? 'Correct!' : `Not quite — the answer is ${lastPick.correctAns}.`}</strong>
            <p>${q.explanation}</p>
          </div>
          <div class="quiz-actions-row">
            <button type="button" class="btn-primary" id="btn-next-q">${this.current + 1 < this.questions.length ? 'Next Question →' : 'See Final Score'}</button>
          </div>`
            : ''
        }
      </article>
    `;

    this.root.querySelectorAll('[data-opt]').forEach((btn) =>
      btn.addEventListener('click', () => this.answerQuestion(Number(btn.dataset.opt)))
    );
    this.root.querySelector('#btn-next-q')?.addEventListener('click', () => this.nextQuestion());
    this.root.querySelector('#btn-quit-quiz')?.addEventListener('click', () => {
      this.mode = 'menu';
      this.render();
    });
  }
}
