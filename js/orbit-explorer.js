/* ==========================================================================
   SOLAR SYSTEM EXPLORER — Orbit Explorer (Rotation vs. Revolution Lab)
   Interactive HTML5 Canvas visual teaching Spin (Day), Orbit (Year),
   Axial Tilt, and Seasons with synchronized telemetry counters.
   ========================================================================== */

import { drawShadedPlanet2D } from './textures.js';

export class OrbitExplorer {
  constructor(bodies) {
    // Only orbiting planets (exclude Sun)
    this.planets = bodies.filter((b) => b.orderFromSun > 0);
    this.activePlanet = this.planets.find((p) => p.id === 'earth') || this.planets[2];

    this.canvas = document.getElementById('orbit-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

    this.mode = 'combined'; // 'combined' | 'rotation' | 'revolution'
    this.isPlaying = true;
    this.isRunning = false;
    this.rafId = null;
    this.speed = 1.2;

    this.showTilt = true;
    this.showTrail = true;
    this.showSeasons = true;

    this.orbitAngle = 0;
    this.spinAngle = 0;
    this.elapsedDays = 0;
    this.trail = [];

    this.stars = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.3,
      a: 0.25 + Math.random() * 0.6
    }));

    this.bindUI();
    this.renderPlanetStrip();
    this.syncStaticHUD();
  }

  bindUI() {
    document.querySelectorAll('[data-orbit-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.orbitMode;
        document.querySelectorAll('[data-orbit-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    const playBtn = document.getElementById('orbit-play-btn');
    playBtn?.addEventListener('click', () => {
      this.isPlaying = !this.isPlaying;
      playBtn.textContent = this.isPlaying ? 'Pause' : 'Play';
    });

    document.getElementById('orbit-reset-btn')?.addEventListener('click', () => {
      this.orbitAngle = 0;
      this.spinAngle = 0;
      this.elapsedDays = 0;
      this.trail = [];
      this.syncLiveHUD();
    });

    const slider = document.getElementById('orbit-speed-slider');
    const speedVal = document.getElementById('orbit-speed-val');
    slider?.addEventListener('input', () => {
      this.speed = parseFloat(slider.value);
      if (speedVal) speedVal.textContent = `${this.speed.toFixed(1)}×`;
    });

    document.getElementById('orbit-show-tilt')?.addEventListener('change', (e) => {
      this.showTilt = e.target.checked;
    });
    document.getElementById('orbit-show-trail')?.addEventListener('change', (e) => {
      this.showTrail = e.target.checked;
    });
    document.getElementById('orbit-show-seasons')?.addEventListener('change', (e) => {
      this.showSeasons = e.target.checked;
    });
  }

  renderPlanetStrip() {
    const strip = document.getElementById('orbit-planet-strip');
    if (!strip) return;
    strip.innerHTML = this.planets
      .map(
        (p) => `
        <button type="button" class="planet-sel-pill ${p.id === this.activePlanet.id ? 'active' : ''}" data-orbit-planet="${p.id}">
          <span class="mini-swatch" style="background:${p.accentColor}"></span>
          <span>${p.name}</span>
        </button>`
      )
      .join('');
    strip.querySelectorAll('[data-orbit-planet]').forEach((btn) => {
      btn.addEventListener('click', () => this.selectPlanet(btn.dataset.orbitPlanet));
    });
  }

  selectPlanet(id) {
    const found = this.planets.find((p) => p.id === id);
    if (!found) return;
    this.activePlanet = found;
    this.orbitAngle = 0;
    this.spinAngle = 0;
    this.elapsedDays = 0;
    this.trail = [];
    this.renderPlanetStrip();
    this.syncStaticHUD();
    this.syncLiveHUD();
  }

  syncStaticHUD() {
    const p = this.activePlanet;
    document.getElementById('orbit-active-title').textContent = `${p.name} — Axial Tilt ${p.axialTilt}°`;
    document.getElementById('orbit-tilt-val').textContent = `${p.axialTilt}°`;
    document.getElementById('orbit-vel-val').textContent = p.stats.orbitalVelocityDisplay;
    document.getElementById('orbit-rot-period').textContent = p.stats.rotationPeriodDisplay;
    document.getElementById('orbit-planet-fact').textContent = p.orbitFact;
  }

  getSeasonLabel() {
    const norm = ((this.orbitAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (this.activePlanet.axialTilt < 5) return 'Minimal Seasons (Low Tilt)';
    if (norm < Math.PI * 0.5) return 'Solstice (Northern Summer)';
    if (norm < Math.PI) return 'Autumnal Equinox';
    if (norm < Math.PI * 1.5) return 'Solstice (Northern Winter)';
    return 'Vernal Equinox';
  }

  syncLiveHUD() {
    const p = this.activePlanet;
    const rotHours = Math.abs(p.stats.rotationPeriodHours || 24);
    const rotations = (this.elapsedDays * 24) / rotHours;
    const revolutions = this.elapsedDays / Math.max(1, p.stats.orbitalPeriodDays || 365.25);

    document.getElementById('orbit-days-val').textContent = Math.floor(this.elapsedDays).toLocaleString();
    document.getElementById('orbit-rot-val').textContent = rotations.toFixed(1);
    document.getElementById('orbit-rev-val').textContent = revolutions.toFixed(2);
    const seasonBadge = document.getElementById('orbit-season-badge');
    if (seasonBadge) {
      seasonBadge.textContent = this.mode === 'rotation'
        ? (p.stats.rotationPeriodHours < 0 ? 'Retrograde Spin (East → West)' : 'Prograde Spin (West → East)')
        : this.getSeasonLabel();
    }
  }

  drawFrame() {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const p = this.activePlanet;

    ctx.clearRect(0, 0, w, h);

    // Subtle background stars
    for (const s of this.stars) {
      ctx.globalAlpha = s.a;
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (this.mode === 'rotation') {
      // Close-up Rotation (Day/Night & Axial Tilt) Focus Mode
      // Sunlight rays from left
      const sunGrad = ctx.createLinearGradient(0, cy, cx + 180, cy);
      sunGrad.addColorStop(0, 'rgba(245, 158, 11, 0.24)');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(28, cy + i * 52);
        ctx.lineTo(cx - 115, cy + i * 52);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      ctx.fillStyle = '#fcd34d';
      ctx.font = '600 13px Space Grotesk, sans-serif';
      ctx.fillText('SUNLIGHT', 28, cy - 135);

      const tiltRad = ((p.id === 'venus' ? 177.4 : p.axialTilt) * Math.PI) / 180;
      const pr = 96;

      // Equator ring indicator
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltRad);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 1.18, pr * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      drawShadedPlanet2D(ctx, cx, cy, pr, p.id, {
        rotationOffset: this.spinAngle,
        lightAngle: Math.PI, // lit from left
        atmosphereColor: p.atmosphereColor,
        tiltDeg: p.id === 'saturn' ? -p.axialTilt : 0
      });

      // Axial tilt pole arrow
      if (this.showTilt) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltRad);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -pr - 48);
        ctx.lineTo(0, pr + 48);
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.font = '600 12px Space Grotesk, sans-serif';
        ctx.fillText('N', -4, -pr - 56);
        ctx.fillText('S', -4, pr + 62);
        ctx.restore();
      }

      // Spin direction label
      const dirText = p.stats.rotationPeriodHours < 0 ? '⟲ Retrograde Spin' : '⟳ Prograde Spin';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${dirText} · 1 Day = ${p.stats.rotationPeriodDisplay}`, cx, h - 26);
      ctx.textAlign = 'left';
      return;
    }

    // Combined or Revolution Focus Mode (Top-Down Elliptical Orbit around Sun)
    const eccScale = Math.min(0.18, (p.stats.eccentricity || 0.02) * 0.9);
    const rx = 285;
    const ry = 185 * (1 - eccScale * 0.45);
    const focusOffset = rx * eccScale;

    // Orbit path ellipse
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Season quadrant markers
    if (this.showSeasons) {
      const markers = [
        { ang: 0, label: 'Solstice' },
        { ang: Math.PI * 0.5, label: 'Equinox' },
        { ang: Math.PI, label: 'Solstice' },
        { ang: Math.PI * 1.5, label: 'Equinox' }
      ];
      ctx.font = '500 12px Space Grotesk, sans-serif';
      ctx.textAlign = 'center';
      for (const m of markers) {
        const mx = cx + Math.cos(m.ang) * rx;
        const my = cy + Math.sin(m.ang) * ry;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.beginPath();
        ctx.arc(mx, my, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(148, 163, 184, 0.9)';
        ctx.fillText(m.label, cx + Math.cos(m.ang) * (rx + 42), cy + Math.sin(m.ang) * (ry + 28));
      }
      ctx.textAlign = 'left';
    }

    // Orbiting planet coords
    const px = cx + Math.cos(this.orbitAngle) * rx;
    const py = cy + Math.sin(this.orbitAngle) * ry;

    // Trail
    if (this.showTrail && this.trail.length > 1) {
      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (let i = 1; i < this.trail.length; i++) {
        ctx.lineTo(this.trail[i].x, this.trail[i].y);
      }
      ctx.strokeStyle = `${p.accentColor}99`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Line connecting Sun to Planet (radius vector)
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx + focusOffset, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sun at focus
    drawShadedPlanet2D(ctx, cx + focusOffset, cy, 42, 'sun', {
      rotationOffset: this.spinAngle * 0.08,
      isSun: true
    });

    // Planet sphere
    const lightAng = Math.atan2(cy - py, cx + focusOffset - px);
    const pr = p.hasRings ? 22 : 25;
    drawShadedPlanet2D(ctx, px, py, pr, p.id, {
      rotationOffset: this.spinAngle,
      lightAngle: lightAng,
      atmosphereColor: p.atmosphereColor,
      tiltDeg: p.id === 'saturn' ? -22 : 0
    });

    // Axial tilt axis line on orbiting planet
    if (this.showTilt) {
      const tiltRad = (Math.min(82, p.axialTilt) * Math.PI) / 180;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(tiltRad);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -pr - 14);
      ctx.lineTo(0, pr + 14);
      ctx.stroke();
      ctx.restore();
    }

    // Bottom info banner inside canvas
    ctx.fillStyle = 'rgba(148, 163, 184, 0.9)';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `1 Year = ${p.stats.orbitalPeriodDisplay}  ·  1 Day = ${p.stats.rotationPeriodDisplay}`,
      cx,
      h - 18
    );
    ctx.textAlign = 'left';
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    let last = performance.now();

    const tick = (now) => {
      if (!this.isRunning) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (this.isPlaying) {
        const p = this.activePlanet;
        const speedMult = this.speed;
        const periodDays = Math.max(88, p.stats.orbitalPeriodDays || 365.25);

        if (this.mode !== 'rotation') {
          this.orbitAngle += dt * 0.55 * speedMult;
          this.elapsedDays += dt * (periodDays / 11.4) * speedMult;
          const rx = 285;
          const ry = 185 * (1 - Math.min(0.18, (p.stats.eccentricity || 0.02) * 0.9) * 0.45);
          this.trail.push({
            x: this.canvas.width / 2 + Math.cos(this.orbitAngle) * rx,
            y: this.canvas.height / 2 + Math.sin(this.orbitAngle) * ry
          });
          if (this.trail.length > 75) this.trail.shift();
        } else {
          this.elapsedDays += dt * 0.85 * speedMult;
        }

        const dir = p.stats.rotationPeriodHours < 0 ? -1 : 1;
        this.spinAngle += dt * (this.mode === 'rotation' ? 0.35 : 0.65) * speedMult * dir;
        this.syncLiveHUD();
      }

      this.drawFrame();
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
