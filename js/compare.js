/**
 * Planet Comparison Module — Select up to 4 celestial bodies side by side.
 * Shows proportional diameter circles with explicit "1 px = X km" scale,
 * linear vs compressed distance-from-Sun bar, and full metric bars/table.
 */

import { CELESTIAL_BODIES, EARTH, getBodyById } from './planets.js';
import { getCompareIds, saveCompareIds } from './storage.js';

export class CompareController {
  constructor(rootEl, { renderGlobeHtml, onInspectBody }) {
    this.root = rootEl;
    this.renderGlobeHtml = renderGlobeHtml;
    this.onInspectBody = onInspectBody;
    this.selectedIds = getCompareIds().filter((id) => getBodyById(id));
    if (this.selectedIds.length < 2) {
      this.selectedIds = ['earth', 'mars', 'jupiter', 'saturn'];
    }
    this.distanceScale = 'compressed'; // 'compressed' | 'linear'
  }

  addBody(id) {
    if (!getBodyById(id)) return;
    if (this.selectedIds.includes(id)) return;
    if (this.selectedIds.length >= 4) {
      this.selectedIds.shift();
    }
    this.selectedIds.push(id);
    saveCompareIds(this.selectedIds);
    this.render();
  }

  toggleBody(id) {
    const idx = this.selectedIds.indexOf(id);
    if (idx >= 0) {
      if (this.selectedIds.length <= 2) return; // Keep at least 2 bodies to compare
      this.selectedIds.splice(idx, 1);
    } else if (this.selectedIds.length < 4) {
      this.selectedIds.push(id);
    } else {
      return;
    }
    saveCompareIds(this.selectedIds);
    this.render();
  }

  applyPreset(ids) {
    this.selectedIds = ids.slice(0, 4);
    saveCompareIds(this.selectedIds);
    this.render();
  }

  render() {
    const bodies = this.selectedIds.map(getBodyById).filter(Boolean);
    const maxDiameter = Math.max(...bodies.map((b) => b.diameterKm));
    const MAX_CIRCLE_PX = window.innerWidth <= 600 ? 112 : 164;
    const kmPerPx = maxDiameter / MAX_CIRCLE_PX;

    const maxAU = Math.max(...bodies.map((b) => b.distanceAU || 0.001), 1);
    const barTrackKm = maxAU * 149598023;
    const BAR_WIDTH_PX = window.innerWidth <= 600 ? 280 : 620;
    const millionKmPerPx = (barTrackKm / 1e6) / BAR_WIDTH_PX;

    const hasSun = bodies.some((b) => b.id === 'sun');
    const noteText = hasSun
      ? 'With the Sun included, smaller rocky planets shrink to tiny specks—showing why textbook diagrams are rarely to true scale.'
      : 'Circles below share one exact linear diameter scale. Every pixel represents the same number of kilometers.';

    const metrics = [
      { label: 'Diameter', key: 'diameterKm', unit: 'km', format: (b) => `${b.diameterKm.toLocaleString()} km` },
      { label: 'Mass (vs Earth)', key: 'earthMassRatio', unit: 'M⊕', format: (b) => `${b.earthMassRatio.toLocaleString()}×` },
      { label: 'Surface Gravity', key: 'gravity', unit: 'm/s²', format: (b) => `${b.gravity} m/s²` },
      { label: 'Mean Temperature', key: 'meanTempC', unit: '°C', format: (b) => `${b.meanTempC} °C`, abs: false },
      { label: 'Distance from Sun', key: 'distanceAU', unit: 'AU', format: (b) => (b.id === 'moon' ? '384,400 km (Earth)' : b.distanceAU === 0 ? '0 AU (Center)' : `${b.distanceAU} AU`) },
      { label: 'Orbital Period', key: 'orbitalPeriodDays', unit: 'd', format: (b) => b.orbitalPeriodLabel },
      { label: 'Day Length', key: null, format: (b) => b.dayLengthLabel },
      { label: 'Orbital Speed', key: 'orbitalVelocityKms', unit: 'km/s', format: (b) => (b.orbitalVelocityKms ? `${b.orbitalVelocityKms} km/s` : '—') },
      { label: 'Density', key: 'densityGcm3', unit: 'g/cm³', format: (b) => `${b.densityGcm3} g/cm³` },
      { label: 'Escape Velocity', key: 'escapeVelocityKms', unit: 'km/s', format: (b) => `${b.escapeVelocityKms} km/s` },
      { label: 'Confirmed Moons', key: 'moonsCount', unit: '', format: (b) => String(b.moonsCount) },
      { label: 'Axial Tilt', key: 'axialTiltDeg', unit: '°', format: (b) => `${b.axialTiltDeg}°` }
    ];

    this.root.innerHTML = `
      <div class="section-head">
        <div>
          <p class="eyebrow">Scale &amp; Telemetry Lab</p>
          <h2>Compare Celestial Bodies</h2>
          <p class="section-sub">Select <strong>2 to 4 bodies</strong> to inspect their true relative sizes, distances from the Sun, and NASA metrics side by side.</p>
        </div>
        <div class="preset-row" role="group" aria-label="Comparison presets">
          <button type="button" class="chip-btn" data-preset="earth,mars,jupiter,saturn">Balanced 4</button>
          <button type="button" class="chip-btn" data-preset="mercury,venus,earth,mars">Rocky Inner</button>
          <button type="button" class="chip-btn" data-preset="jupiter,saturn,uranus,neptune">Outer Giants</button>
          <button type="button" class="chip-btn" data-preset="sun,jupiter,earth,moon">With Sun</button>
        </div>
      </div>

      <div class="compare-picker" role="group" aria-label="Select up to 4 bodies to compare">
        ${CELESTIAL_BODIES.map((b) => {
          const active = this.selectedIds.includes(b.id);
          const disabled = !active && this.selectedIds.length >= 4;
          return `
            <button type="button" class="picker-pill ${active ? 'active' : ''}" data-pick="${b.id}" aria-pressed="${active}" ${disabled ? 'title="Remove one body first (max 4)"' : ''}>
              <span class="swatch" style="background:${b.colour}"></span>
              <span>${b.name}</span>
              ${active ? '<span class="pill-check" aria-hidden="true">✓</span>' : ''}
            </button>`;
        }).join('')}
      </div>
      <p class="helper-note" id="compare-count">${this.selectedIds.length} / 4 selected · Minimum 2, maximum 4 bodies.</p>

      <article class="glass-card scale-stage-card">
        <div class="card-top-bar">
          <div>
            <h3>Relative Diameter to True Scale</h3>
            <p class="muted-text">${noteText}</p>
          </div>
          <span class="scale-badge" aria-live="polite">Scale: 1 px = ${Math.round(kmPerPx).toLocaleString()} km</span>
        </div>

        <div class="scale-stage">
          ${bodies.map((b) => {
            const rawPx = b.diameterKm / kmPerPx;
            const px = Math.max(4, Math.round(rawPx));
            const earthRatio = (b.diameterKm / EARTH.diameterKm).toFixed(2);
            return `
              <div class="scale-col">
                <div class="scale-circle-slot" style="height:${MAX_CIRCLE_PX + 12}px">
                  <button type="button" class="scale-globe-btn" data-inspect="${b.id}" aria-label="Inspect ${b.name}" style="width:${px}px;height:${px}px">
                    ${this.renderGlobeHtml(b, px)}
                  </button>
                </div>
                <strong>${b.name}</strong>
                <span>${b.diameterKm.toLocaleString()} km</span>
                <small>${earthRatio}× Earth</small>
                ${rawPx < 4 ? '<small class="tiny-flag">(enlarged min 4 px)</small>' : ''}
              </div>`;
          }).join('')}
        </div>
      </article>

      <article class="glass-card">
        <div class="card-top-bar">
          <div>
            <h3>Distance from Sun Bar</h3>
            <p class="muted-text">Compare how crowded the inner rocky planets are versus the vast outer Solar System.</p>
          </div>
          <div class="toggle-pair" role="group" aria-label="Distance bar scale">
            <button type="button" class="chip-btn ${this.distanceScale === 'compressed' ? 'active' : ''}" data-dscale="compressed">Compressed (√AU)</button>
            <button type="button" class="chip-btn ${this.distanceScale === 'linear' ? 'active' : ''}" data-dscale="linear">Linear AU</button>
          </div>
        </div>
        <p class="scale-inline-note">
          ${
            this.distanceScale === 'linear'
              ? `Linear bar scale: <strong>1 px ≈ ${millionKmPerPx.toFixed(2)} million km</strong> across ~${BAR_WIDTH_PX}px reference span.`
              : 'Compressed square-root scale: <strong>pos = √(AU / max AU) × 100%</strong> so inner planets stay readable.'
          }
        </p>

        <div class="distance-ruler">
          <div class="distance-sun-dot" title="Sun (0 AU)">☀</div>
          <div class="distance-track">
            ${bodies
              .filter((b) => b.id !== 'sun')
              .map((b) => {
                const au = b.distanceAU || 0;
                const pct =
                  this.distanceScale === 'linear'
                    ? (au / maxAU) * 96
                    : (Math.sqrt(au) / Math.sqrt(maxAU)) * 96;
                return `
                  <div class="dist-marker" style="left:${Math.min(97, Math.max(2, pct)).toFixed(2)}%">
                    <span class="dist-dot" style="background:${b.colour}"></span>
                    <span class="dist-label">${b.name}<br><small>${au} AU</small></span>
                  </div>`;
              })
              .join('')}
          </div>
        </div>
      </article>

      <article class="glass-card">
        <h3>Side-by-Side NASA Data Matrix</h3>
        <div class="table-scroll">
          <table class="compare-table">
            <thead>
              <tr>
                <th scope="col">Metric</th>
                ${bodies.map((b) => `<th scope="col"><span class="swatch" style="background:${b.colour}"></span> ${b.name}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${metrics
                .map((m) => {
                  const maxVal = m.key ? Math.max(...bodies.map((b) => Math.abs(b[m.key] || 0)), 1) : 1;
                  return `
                    <tr>
                      <th scope="row">${m.label}</th>
                      ${bodies
                        .map((b) => {
                          const val = m.key ? Math.abs(b[m.key] || 0) : 0;
                          const pct = m.key && m.label !== 'Mean Temperature' ? Math.max(3, (val / maxVal) * 100) : 0;
                          return `
                            <td>
                              <div class="cell-val">${m.format(b)}</div>
                              ${
                                m.key && m.label !== 'Mean Temperature' && val > 0
                                  ? `<div class="mini-bar"><div class="mini-bar-fill" style="width:${pct.toFixed(1)}%;background:${b.colour}"></div></div>`
                                  : ''
                              }
                            </td>`;
                        })
                        .join('')}
                    </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </article>
    `;

    this.root.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => this.toggleBody(btn.dataset.pick));
    });
    this.root.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => this.applyPreset(btn.dataset.preset.split(',')));
    });
    this.root.querySelectorAll('[data-dscale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.distanceScale = btn.dataset.dscale;
        this.render();
      });
    });
    this.root.querySelectorAll('[data-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => this.onInspectBody(btn.dataset.inspect));
    });
  }
}
