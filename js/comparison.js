/* ==========================================================================
   SOLAR SYSTEM EXPLORER — Side-by-Side Planet Comparison Module
   Integrates approved local globe renders (assets/textures/*.jpg) with
   offline procedural Canvas fallback (Neptune), true diameter ratio guide,
   horizontal comparison bars, and glowing difference badges.
   ========================================================================== */

import { drawShadedPlanet2D } from './textures.js';
import { getCategoryBadgeClass, getPlanetFallbackDataUrl } from './planets.js';

function formatRatioBadge(a, b, nameA, nameB, unit = '', useDiff = false) {
  if (a === b) return { text: 'Equal', cls: 'diff-eq' };
  const absA = Math.abs(a);
  const absB = Math.abs(b);

  if (useDiff) {
    const winner = a > b ? nameA : nameB;
    const diff = Math.abs(a - b).toFixed(1).replace(/\.0$/, '');
    return {
      text: `${winner} +${diff}${unit}`,
      cls: a > b ? 'diff-a' : 'diff-b'
    };
  }

  if (absA > 0 && absB > 0) {
    const bigger = a > b ? nameA : nameB;
    const ratio = Math.max(absA, absB) / Math.min(absA, absB);
    const label = ratio >= 10
      ? `${bigger} ${ratio >= 100 ? Math.round(ratio).toLocaleString() : ratio.toFixed(1)}×`
      : ratio >= 1.5
        ? `${bigger} ${ratio.toFixed(2).replace(/\.00$/, '')}×`
        : `${bigger} +${Math.round((ratio - 1) * 100)}%`;
    return { text: label, cls: a > b ? 'diff-a' : 'diff-b' };
  }

  const diff = Math.abs(a - b);
  return {
    text: `${a > b ? nameA : nameB} +${diff.toLocaleString()}${unit}`,
    cls: a > b ? 'diff-a' : 'diff-b'
  };
}

export class ComparisonController {
  constructor(bodies, onInspectPlanet) {
    this.bodies = bodies;
    this.onInspectPlanet = onInspectPlanet;
    this.idA = 'earth';
    this.idB = 'mars';

    this.selectA = document.getElementById('compare-select-a');
    this.selectB = document.getElementById('compare-select-b');
    this.swapBtn = document.getElementById('btn-compare-swap');
    this.cardsRow = document.getElementById('compare-cards-row');
    this.barsWrap = document.getElementById('compare-bars-wrap');
    this.tableBody = document.getElementById('compare-table-body');
    this.thA = document.getElementById('compare-th-a');
    this.thB = document.getElementById('compare-th-b');
    this.ratioSummary = document.getElementById('compare-ratio-summary');

    this.init();
  }

  init() {
    if (!this.selectA || !this.selectB) return;

    const optionsHtml = this.bodies
      .map((b) => `<option value="${b.id}">${b.name} (${b.category})</option>`)
      .join('');
    this.selectA.innerHTML = optionsHtml;
    this.selectB.innerHTML = optionsHtml;
    this.selectA.value = this.idA;
    this.selectB.value = this.idB;

    this.selectA.addEventListener('change', () => {
      this.idA = this.selectA.value;
      this.render();
    });
    this.selectB.addEventListener('change', () => {
      this.idB = this.selectB.value;
      this.render();
    });
    this.swapBtn?.addEventListener('click', () => {
      [this.idA, this.idB] = [this.idB, this.idA];
      this.selectA.value = this.idA;
      this.selectB.value = this.idB;
      this.render();
    });

    document.querySelectorAll('[data-pair]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = btn.dataset.pair.split(',');
        this.setPair(a, b);
      });
    });

    this.render();
  }

  setPair(idA, idB) {
    if (this.bodies.some((b) => b.id === idA)) this.idA = idA;
    if (this.bodies.some((b) => b.id === idB)) this.idB = idB;
    if (this.selectA) this.selectA.value = this.idA;
    if (this.selectB) this.selectB.value = this.idB;
    this.render();
  }

  render() {
    const a = this.bodies.find((b) => b.id === this.idA) || this.bodies[3];
    const b = this.bodies.find((b) => b.id === this.idB) || this.bodies[4];

    document.querySelectorAll('[data-pair]').forEach((btn) => {
      const [pa, pb] = btn.dataset.pair.split(',');
      btn.classList.toggle('active', (pa === a.id && pb === b.id) || (pa === b.id && pb === a.id));
    });

    // True physical diameter ratio summary
    const maxDiam = Math.max(a.stats.diameterKm, b.stats.diameterKm);
    const minDiam = Math.min(a.stats.diameterKm, b.stats.diameterKm);
    const diamRatio = maxDiam / Math.max(1, minDiam);
    if (this.ratioSummary) {
      if (a.id === b.id) {
        this.ratioSummary.textContent = `1 : 1 Identical Diameter (${a.stats.diameterDisplay})`;
      } else {
        const larger = a.stats.diameterKm >= b.stats.diameterKm ? a : b;
        const smaller = larger.id === a.id ? b : a;
        this.ratioSummary.textContent =
          `True Diameter Ratio: ${larger.name} is ${diamRatio >= 10 ? diamRatio.toFixed(1) : diamRatio.toFixed(2)}× wider than ${smaller.name}`;
      }
    }

    // Proportional sphere size inside the 122px card visual (clamped min so tiny Mercury vs Sun stays visible)
    const visualSizeFor = (diam) => Math.max(42, Math.min(108, Math.round(108 * Math.pow(diam / maxDiam, 0.36))));

    this.cardsRow.innerHTML = [
      { body: a, other: b, tag: 'World A', color: '#38BDF8', cid: 'cmp-visual-a' },
      { body: b, other: a, tag: 'World B', color: '#F59E0B', cid: 'cmp-visual-b' }
    ]
      .map(({ body, other, tag, color, cid }) => {
        const sizePx = visualSizeFor(body.stats.diameterKm);
        const isSmaller = body.stats.diameterKm < other.stats.diameterKm;
        const imgSrc = body.image || '';
        const visualHtml = imgSrc
          ? `<img id="${cid}" src="${imgSrc}" alt="${body.name}" width="${sizePx}" height="${sizePx}" style="width:${sizePx}px;height:${sizePx}px;mix-blend-mode:lighten;" />`
          : `<canvas id="${cid}" width="118" height="118"></canvas>`;

        return `
        <div class="col-md-6">
          <div class="glass-panel compare-world-card" style="border-color:${color}66">
            <div class="compare-sphere-wrap">
              ${isSmaller ? `<span class="scale-ring-guide" title="Reference size of ${other.name}"></span>` : ''}
              ${visualHtml}
            </div>
            <div class="flex-grow-1">
              <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                <span class="order-badge" style="color:${color};border-color:${color}66">${tag}</span>
                <span class="${getCategoryBadgeClass(body.category)}">${body.category}</span>
              </div>
              <h3 class="display-font text-uppercase letter-wide mb-1">${body.name}</h3>
              <p class="small text-slate mb-2">${body.subtitle}</p>
              <div class="small text-light mb-1">
                <strong>${body.stats.diameterDisplay}</strong> · <span>${body.stats.distanceFromSunDisplay}</span>
              </div>
              <div class="small text-cyan mb-2">
                Mass: <strong>${body.stats.massEarths.toLocaleString()} M⊕</strong> <span class="text-slate">(${body.stats.massKg})</span>
              </div>
              <button type="button" class="btn-subtle-glass btn-sm-pill" data-cmp-detail="${body.id}">
                View Full Details
              </button>
            </div>
          </div>
        </div>`;
      })
      .join('');

    // Wire error fallback for approved images & render procedural canvas for Neptune
    [
      { body: a, cid: 'cmp-visual-a' },
      { body: b, cid: 'cmp-visual-b' }
    ].forEach(({ body, cid }) => {
      const el = document.getElementById(cid);
      if (!el) return;
      if (el.tagName === 'IMG') {
        el.onerror = () => {
          el.onerror = null;
          el.src = getPlanetFallbackDataUrl(body, 118);
        };
      } else {
        const sizePx = visualSizeFor(body.stats.diameterKm);
        drawShadedPlanet2D(el.getContext('2d'), 59, 59, sizePx * 0.44, body.id, {
          rotationOffset: 0.28,
          atmosphereColor: body.atmosphereColor
        });
      }
    });

    this.cardsRow.querySelectorAll('[data-cmp-detail]').forEach((btn) => {
      btn.addEventListener('click', () => this.onInspectPlanet?.(btn.dataset.cmpDetail));
    });

    const chartMetrics = [
      { label: 'Diameter (km)', va: a.stats.diameterKm, vb: b.stats.diameterKm, fa: a.stats.diameterDisplay, fb: b.stats.diameterDisplay },
      { label: 'Mass (Earth masses, log scale)', va: Math.log10(Math.max(1, a.stats.massEarths * 100)), vb: Math.log10(Math.max(1, b.stats.massEarths * 100)), fa: `${a.stats.massEarths.toLocaleString()} M⊕`, fb: `${b.stats.massEarths.toLocaleString()} M⊕` },
      { label: '60 kg Person Weight (Gravity)', va: a.stats.gravityMs2 * (60 / 9.81), vb: b.stats.gravityMs2 * (60 / 9.81), fa: `${(a.stats.gravityMs2 * (60 / 9.81)).toFixed(1)} kg`, fb: `${(b.stats.gravityMs2 * (60 / 9.81)).toFixed(1)} kg` },
      { label: 'Surface Gravity (m/s²)', va: a.stats.gravityMs2, vb: b.stats.gravityMs2, fa: a.stats.gravityDisplay, fb: b.stats.gravityDisplay },
      { label: 'Distance from Sun (M km)', va: a.stats.distanceFromSunMkm, vb: b.stats.distanceFromSunMkm, fa: a.stats.distanceFromSunDisplay, fb: b.stats.distanceFromSunDisplay },
      { label: 'Orbital Velocity (km/s)', va: a.stats.orbitalVelocityKms, vb: b.stats.orbitalVelocityKms, fa: a.stats.orbitalVelocityDisplay, fb: b.stats.orbitalVelocityDisplay },
      { label: 'Confirmed Moons', va: a.moonsCount, vb: b.moonsCount, fa: String(a.moonsCount), fb: String(b.moonsCount) },
      { label: 'Mean Density (g/cm³)', va: parseFloat(a.stats.meanDensity) || 0, vb: parseFloat(b.stats.meanDensity) || 0, fa: a.stats.meanDensity, fb: b.stats.meanDensity }
    ];

    this.barsWrap.innerHTML = chartMetrics
      .map((m) => {
        const max = Math.max(m.va, m.vb, 0.001);
        const wa = m.va <= 0 ? 2 : Math.max(4, Math.round((m.va / max) * 100));
        const wb = m.vb <= 0 ? 2 : Math.max(4, Math.round((m.vb / max) * 100));
        return `
          <div class="compare-bar-item">
            <div class="small fw-semibold text-light mb-2">${m.label}</div>
            <div class="mb-2">
              <div class="d-flex justify-content-between small">
                <span class="text-cyan">${a.name}</span>
                <span>${m.fa}</span>
              </div>
              <div class="compare-bar-track"><div class="compare-bar-fill-a" style="width:${wa}%"></div></div>
            </div>
            <div>
              <div class="d-flex justify-content-between small">
                <span class="text-amber">${b.name}</span>
                <span>${m.fb}</span>
              </div>
              <div class="compare-bar-track"><div class="compare-bar-fill-b" style="width:${wb}%"></div></div>
            </div>
          </div>`;
      })
      .join('');

    this.thA.textContent = a.name;
    this.thB.textContent = b.name;

    const rows = [
      ['Category', a.category, b.category, { text: a.category === b.category ? 'Same Type' : 'Different Type', cls: 'diff-eq' }],
      ['Diameter', a.stats.diameterDisplay, b.stats.diameterDisplay, formatRatioBadge(a.stats.diameterKm, b.stats.diameterKm, a.name, b.name)],
      ['Mass (kg)', a.stats.massKg, b.stats.massKg, formatRatioBadge(a.stats.massEarths, b.stats.massEarths, a.name, b.name)],
      ['Mass (Earth Masses)', `${a.stats.massEarths.toLocaleString()} M⊕`, `${b.stats.massEarths.toLocaleString()} M⊕`, formatRatioBadge(a.stats.massEarths, b.stats.massEarths, a.name, b.name)],
      ['60 kg Weight Equivalent', `${(a.stats.gravityMs2 * (60 / 9.81)).toFixed(1)} kg`, `${(b.stats.gravityMs2 * (60 / 9.81)).toFixed(1)} kg`, formatRatioBadge(a.stats.gravityMs2, b.stats.gravityMs2, a.name, b.name)],
      ['Distance from Sun', a.stats.distanceFromSunDisplay, b.stats.distanceFromSunDisplay, formatRatioBadge(a.stats.distanceFromSunMkm, b.stats.distanceFromSunMkm, a.name, b.name, 'M km', true)],
      ['Surface Gravity', a.stats.gravityDisplay, b.stats.gravityDisplay, formatRatioBadge(a.stats.gravityMs2, b.stats.gravityMs2, a.name, b.name)],
      ['Orbital Period', a.stats.orbitalPeriodDisplay, b.stats.orbitalPeriodDisplay, formatRatioBadge(a.stats.orbitalPeriodDays, b.stats.orbitalPeriodDays, a.name, b.name, ' d', true)],
      ['Rotation Period', a.stats.rotationPeriodDisplay, b.stats.rotationPeriodDisplay, formatRatioBadge(Math.abs(a.stats.rotationPeriodHours), Math.abs(b.stats.rotationPeriodHours), a.name, b.name)],
      ['Avg Temperature', a.stats.tempDisplay, b.stats.tempDisplay, formatRatioBadge(a.stats.avgTempC, b.stats.avgTempC, a.name, b.name, ' °C', true)],
      ['Axial Tilt', `${a.axialTilt}°`, `${b.axialTilt}°`, formatRatioBadge(a.axialTilt, b.axialTilt, a.name, b.name, '°', true)],
      ['Escape Velocity', `${a.stats.escapeVelocityKms} km/s`, `${b.stats.escapeVelocityKms} km/s`, formatRatioBadge(a.stats.escapeVelocityKms, b.stats.escapeVelocityKms, a.name, b.name)],
      ['Moons', String(a.moonsCount), String(b.moonsCount), formatRatioBadge(a.moonsCount, b.moonsCount, a.name, b.name, ' Moons', true)]
    ];

    this.tableBody.innerHTML = rows
      .map(
        ([label, va, vb, badge]) => `
        <tr>
          <td class="text-slate">${label}</td>
          <td class="fw-semibold">${va}</td>
          <td class="fw-semibold">${vb}</td>
          <td class="text-end"><span class="diff-badge ${badge.cls}">${badge.text}</span></td>
        </tr>`
      )
      .join('');
  }
}
