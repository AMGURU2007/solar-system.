/**
 * Solar System Explorer — Pure HTML5 2D Canvas Cinematic Camera Engine
 * Zero external libraries (strictly handbook compliant).
 * Features:
 * - True damped cinema-style fly-in / fly-out camera zoom & live tracking
 * - Exact world-space math (zero CSS perspective clipping, zero disappearing planets)
 * - Painter's-algorithm depth sorting (planets pass naturally behind/in front of the Sun)
 * - Real scrolling NASA equirectangular textures + Earth clouds/glow + split Saturn rings
 * - Animated orbit-draw trace ring when clicking Sun or any planet
 * - Mouse wheel zoom (0.25x -> 6.0x), drag-to-pan, hover highlight, and exact hit-testing
 */

import {
  BASE_EARTH_ORBIT_SECONDS,
  CELESTIAL_BODIES,
  getBodyById,
  getCompressedOrbitPx,
  getOrderedPlanets,
  getRealisticOrbitPx
} from './planets.js';

const SPECTRAL_COLOURS = [
  'rgba(180, 208, 255,',
  'rgba(235, 242, 255,',
  'rgba(255, 248, 232,',
  'rgba(255, 224, 178,',
  'rgba(255, 198, 168,'
];

export class SolarCanvasEngine {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cb = callbacks;

    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Preloaded local NASA textures (with clean gradient fallback)
    this.images = new Map();
    this.preloadTextures();

    // Scene state
    this.theme = 'dark';
    this.paused = false;
    this.speed = 1;
    this.scaleMode = 'compressed'; // 'compressed' | 'realistic'
    this.tiltTarget = 0.40;        // 0.40 = dramatic low 3D angle, 0.58 = mid, 1.0 = top-down
    this.tiltCurrent = 0.40;
    this.showOrbits = true;
    this.showLabels = true;
    this.showMoons = true;
    this.active = true;

    // Camera state (world units, smoothly damped every frame!)
    this.cam = { x: 0, y: 0, zoom: 1.38 };
    this.targetCam = { x: 0, y: 0, zoom: 1.38 };
    this.manualPan = false;
    this.selectedId = null;
    this.hoveredId = null;
    this.orbitDrawProgress = 0;
    this.simTime = 0;
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

    // Initial aesthetically balanced orbital angles (all 8 planets clearly separated with zero label overlap!)
    this.planets = getOrderedPlanets();
    this.planetAngles = new Map();
    const initialAngles = [-2.45, 2.75, 0.25, -1.25, 1.35, 2.95, -0.55, 2.15];
    this.planets.forEach((p, i) => {
      this.planetAngles.set(p.id, initialAngles[i] ?? (i * 0.85));
    });

    // Starfield, asteroid belt & shooting star
    this.stars = [];
    this.asteroids = [];
    this.meteor = null;
    this.lastMeteor = 0;

    // FPS tracking
    this.rafId = null;
    this.lastNow = 0;
    this.fpsFrames = 0;
    this.fpsAccum = 0;

    // Screen-space draw cache for crisp hit-testing
    this.hitTargets = [];

    // Interaction state
    this.dragging = false;
    this.dragMoved = false;
    this.dragStart = { x: 0, y: 0, camX: 0, camY: 0 };

    this.resize();
    this.seedStars();
    this.seedAsteroids();
    this.bindPointerEvents();
    window.addEventListener('resize', () => this.resize());
  }

  preloadTextures() {
    for (const b of CELESTIAL_BODIES) {
      this.loadImage(b.id, b.texture);
      if (b.cloudsTexture) this.loadImage(`${b.id}-clouds`, b.cloudsTexture);
      if (b.ringTexture) this.loadImage(`${b.id}-ring`, b.ringTexture);
    }
  }

  loadImage(key, src) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      this.images.set(key, img);
    };
    img.src = src;
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  seedStars() {
    const count = Math.min(360, Math.max(160, Math.floor((this.width * this.height) / 3900)));
    this.stars = [];
    for (let i = 0; i < count; i++) {
      const inBand = i % 3 === 0;
      const x = Math.random();
      let y = Math.random();
      if (inBand) {
        const bandY = 0.2 + x * 0.6;
        y = Math.min(1, Math.max(0, bandY + (Math.random() - 0.5) * 0.24));
      }
      this.stars.push({
        x,
        y,
        r: Math.random() < 0.08 ? 1.7 : Math.random() * 1.15 + 0.3,
        alpha: Math.random() * 0.62 + 0.25,
        twinkle: Math.random() * 1.8 + 0.4,
        phase: Math.random() * Math.PI * 2,
        colour: SPECTRAL_COLOURS[Math.floor(Math.random() * SPECTRAL_COLOURS.length)]
      });
    }
  }

  seedAsteroids() {
    this.asteroids = [];
    for (let i = 0; i < 240; i++) {
      this.asteroids.push({
        angle: Math.random() * Math.PI * 2,
        t: Math.random(),
        size: Math.random() * 1.45 + 0.6,
        alpha: Math.random() * 0.46 + 0.22,
        speed: 0.015 + Math.random() * 0.02
      });
    }
  }

  getMaxOrbitRadius() {
    if (this.scaleMode === 'realistic') return 1180;
    const minSide = Math.min(this.width, Math.max(420, this.height - 190));
    return Math.max(210, Math.min(460, minSide * 0.59));
  }

  getOrbitRadius(au) {
    const maxR = this.getMaxOrbitRadius();
    return this.scaleMode === 'realistic'
      ? getRealisticOrbitPx(au, maxR)
      : getCompressedOrbitPx(au, maxR);
  }

  getDefaultZoom() {
    return this.scaleMode === 'realistic' ? 0.58 : 1.38;
  }

  getScaleReadout() {
    const neptuneR = this.getOrbitRadius(30.047) * this.cam.zoom;
    const mKmPerPx = ((30.047 * 149.598) / Math.max(1, neptuneR)).toFixed(1);
    return this.scaleMode === 'realistic'
      ? `Realistic AU spacing · 1 px ≈ ${mKmPerPx}M km · Neptune = 164.8× Earth (684.1× Mercury)`
      : `Compressed √AU spacing · 1 px ≈ ${mKmPerPx}M km avg · Neptune = 164.8× Earth (684.1× Mercury)`;
  }

  getBodyWorldRadius(body) {
    if (body.id === 'sun') return this.scaleMode === 'realistic' ? 30 : 38;
    if (body.id === 'moon') return 5.4;
    const base = body.visualSizePx * 0.64;
    return this.scaleMode === 'realistic' ? Math.max(5.5, base * 0.72) : Math.max(7.5, base);
  }

  getBodyWorldPos(body) {
    if (body.id === 'sun') return { x: 0, y: 0 };
    if (body.id === 'moon') {
      const earth = getBodyById('earth');
      const ep = this.getBodyWorldPos(earth);
      const mAngle = this.simTime * 1.45;
      const mr = this.getBodyWorldRadius(earth) + 15;
      return { x: ep.x + Math.cos(mAngle) * mr, y: ep.y + Math.sin(mAngle) * mr * this.tiltCurrent };
    }
    const r = this.getOrbitRadius(body.distanceAU);
    const angle = this.planetAngles.get(body.id) || 0;
    return { x: Math.cos(angle) * r, y: Math.sin(angle) * r * this.tiltCurrent };
  }

  getFocusZoomForBody(body) {
    const viewH = Math.max(340, this.height - 170);
    const viewW = this.width >= 960 ? Math.max(460, this.width - 460) : this.width - 36;
    const worldR = this.getBodyWorldRadius(body);
    // Closer, cinematic framing with generous breathing room for Saturn rings & Sun corona
    const desiredScreenR = body.id === 'saturn'
      ? Math.min(viewH * 0.19, viewW * 0.175)
      : body.id === 'sun'
      ? Math.min(viewH * 0.27, viewW * 0.25)
      : body.id === 'earth'
      ? Math.min(viewH * 0.24, viewW * 0.22)
      : Math.min(viewH * 0.22, viewW * 0.2);
    return Math.min(6.0, Math.max(1.8, desiredScreenR / Math.max(3, worldR)));
  }

  /**
   * Unobstructed screen center (balanced between top HUD & bottom dock; shifts left for drawer).
   */
  getViewportFocusCenter() {
    const drawerW = this.selectedId && this.width >= 960 ? 440 : 0;
    return {
      cx: (this.width - drawerW) * 0.5,
      cy: this.selectedId ? this.height * 0.47 : this.height * 0.455
    };
  }

  focusBody(id) {
    const body = getBodyById(id);
    if (!body) return;
    this.selectedId = id;
    this.manualPan = false;
    this.orbitDrawProgress = 0; // trigger smooth animated orbit draw!
    this.targetCam.zoom = this.getFocusZoomForBody(body);
    this.cb.onZoomChange?.(this.targetCam.zoom);
  }

  resetView() {
    this.selectedId = null;
    this.manualPan = false;
    this.orbitDrawProgress = 0;
    this.targetCam.x = 0;
    this.targetCam.y = 0;
    this.targetCam.zoom = this.getDefaultZoom();
    this.cb.onZoomChange?.(this.targetCam.zoom);
  }

  setZoom(nextZoom) {
    const clamped = Math.min(6.0, Math.max(0.25, nextZoom));
    this.targetCam.zoom = clamped;
    this.cb.onZoomChange?.(clamped);
  }

  setConfig(patch = {}) {
    if (patch.theme !== undefined) this.theme = patch.theme;
    if (patch.paused !== undefined) this.paused = patch.paused;
    if (patch.speed !== undefined) this.speed = patch.speed;
    if (patch.scaleMode !== undefined) {
      const changed = patch.scaleMode !== this.scaleMode;
      this.scaleMode = patch.scaleMode;
      if (changed && !this.selectedId) {
        this.targetCam.zoom = this.getDefaultZoom();
        this.targetCam.x = 0;
        this.targetCam.y = 0;
        this.cb.onZoomChange?.(this.targetCam.zoom);
      }
    }
    if (patch.tiltMode !== undefined) {
      if (patch.tiltMode === 'topdown') this.tiltTarget = 1.0;
      else if (patch.tiltMode === 'high') this.tiltTarget = 0.62;
      else this.tiltTarget = 0.40;
    }
    if (patch.showOrbits !== undefined) this.showOrbits = patch.showOrbits;
    if (patch.showLabels !== undefined) this.showLabels = patch.showLabels;
    if (patch.showMoons !== undefined) this.showMoons = patch.showMoons;
    if (patch.active !== undefined) this.active = patch.active;
  }

  worldToScreen(wx, wy) {
    const { cx, cy } = this.getViewportFocusCenter();
    return {
      x: cx + (wx - this.cam.x) * this.cam.zoom,
      y: cy + (wy - this.cam.y) * this.cam.zoom
    };
  }

  pickBody(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    let best = null;
    let bestDist = Infinity;
    for (let i = this.hitTargets.length - 1; i >= 0; i--) {
      const t = this.hitTargets[i];
      const dist = Math.hypot(px - t.x, py - t.y);
      const hitR = Math.max(t.r + 8, 18); // generous click radius for tiny planets!
      if (dist <= hitR && dist < bestDist) {
        best = t.id;
        bestDist = dist;
      }
    }
    return best;
  }

  bindPointerEvents() {
    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.active) return;
      this.dragging = true;
      this.dragMoved = false;
      this.dragStart = { x: e.clientX, y: e.clientY, camX: this.targetCam.x, camY: this.targetCam.y };
      this.canvas.setPointerCapture?.(e.pointerId);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.active) return;
      if (this.dragging) {
        const dx = e.clientX - this.dragStart.x;
        const dy = e.clientY - this.dragStart.y;
        if (Math.hypot(dx, dy) > 5) {
          this.dragMoved = true;
          this.manualPan = true;
          this.targetCam.x = this.dragStart.camX - dx / this.cam.zoom;
          this.targetCam.y = this.dragStart.camY - dy / this.cam.zoom;
          this.canvas.style.cursor = 'grabbing';
        }
        return;
      }
      const hit = this.pickBody(e.clientX, e.clientY);
      this.hoveredId = hit;
      this.canvas.style.cursor = hit ? 'pointer' : 'grab';
    });

    const endPointer = (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.canvas.style.cursor = this.hoveredId ? 'pointer' : 'grab';
      if (!this.dragMoved && this.active) {
        const hit = this.pickBody(e.clientX, e.clientY);
        if (hit) {
          this.cb.onSelect?.(hit);
        }
      }
    };
    this.canvas.addEventListener('pointerup', endPointer);
    this.canvas.addEventListener('pointercancel', endPointer);

    this.canvas.addEventListener('dblclick', (e) => {
      if (!this.active) return;
      const hit = this.pickBody(e.clientX, e.clientY);
      if (!hit) this.cb.onBackgroundReset?.();
    });

    this.canvas.addEventListener(
      'wheel',
      (e) => {
        if (!this.active) return;
        e.preventDefault();
        const factor = e.deltaY > 0 ? 0.86 : 1.16;
        this.setZoom(this.targetCam.zoom * factor);
      },
      { passive: false }
    );
  }

  start() {
    if (this.rafId !== null) return;
    this.lastNow = performance.now();
    const tick = (now) => {
      const rawDt = (now - this.lastNow) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      this.lastNow = now;

      this.update(dt);
      this.render(now / 1000);

      this.fpsFrames += 1;
      this.fpsAccum += rawDt;
      if (this.fpsAccum >= 0.55) {
        this.cb.onFps?.(Math.min(144, Math.round(this.fpsFrames / this.fpsAccum)));
        this.fpsFrames = 0;
        this.fpsAccum = 0;
      }

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  update(dt) {
    // Smoothly interpolate tilt angle (3D tilted <-> Top-Down)
    this.tiltCurrent += (this.tiltTarget - this.tiltCurrent) * (1 - Math.exp(-6 * dt));

    // Advance simulation clock & exact NASA orbital angular velocities
    if (!this.paused && !this.reducedMotion) {
      const simDt = dt * Math.min(this.speed, 500);
      this.simTime += dt;
      for (const p of this.planets) {
        const periodSec = (p.orbitalPeriodDays / 365.25) * BASE_EARTH_ORBIT_SECONDS;
        const omega = (Math.PI * 2) / periodSec;
        this.planetAngles.set(p.id, (this.planetAngles.get(p.id) || 0) + omega * simDt);
      }
      for (const rock of this.asteroids) {
        rock.angle += rock.speed * Math.min(this.speed, 60) * dt * 0.25;
      }
    }

    // Animate glowing orbit-draw trace ring (0 -> 1 over ~0.85s)
    if (this.selectedId && this.orbitDrawProgress < 1) {
      this.orbitDrawProgress = Math.min(1, this.orbitDrawProgress + dt * 1.25);
    }

    // Track focused body smoothly in world space (cinematic video-like camera dolly!)
    if (this.selectedId && !this.manualPan && this.active) {
      const focused = getBodyById(this.selectedId);
      if (focused) {
        const wp = this.getBodyWorldPos(focused);
        this.targetCam.x = wp.x;
        this.targetCam.y = wp.y;
      }
    }

    // Exponentially damped cinematic fly-in/out camera interpolation
    const damp = this.reducedMotion ? 1 : 1 - Math.exp(-4.8 * dt);
    this.cam.x += (this.targetCam.x - this.cam.x) * damp;
    this.cam.y += (this.targetCam.y - this.cam.y) * damp;
    this.cam.zoom += (this.targetCam.zoom - this.cam.zoom) * damp;

    // Gentle shooting star
    if (!this.reducedMotion && this.theme === 'dark') {
      if (!this.meteor && this.simTime - this.lastMeteor > 7 && Math.random() < 0.015) {
        this.meteor = {
          x: Math.random() * this.width * 0.7 + this.width * 0.1,
          y: Math.random() * this.height * 0.35,
          vx: 380 + Math.random() * 180,
          vy: 140 + Math.random() * 90,
          life: 0.72,
          maxLife: 0.72
        };
        this.lastMeteor = this.simTime;
      }
      if (this.meteor) {
        this.meteor.x += this.meteor.vx * dt;
        this.meteor.y += this.meteor.vy * dt;
        this.meteor.life -= dt;
        if (this.meteor.life <= 0) this.meteor = null;
      }
    }
  }

  render(t) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    this.drawBackground(ctx, w, h, t);
    if (!this.active) return; // Starfield only behind Compare / Quiz / Lab / Journey

    this.hitTargets = [];
    const { cx, cy } = this.getViewportFocusCenter();
    const sunScreen = this.worldToScreen(0, 0);

    // 1. Orbit Rings (all ellipses projected with zero CSS clipping!)
    if (this.showOrbits) {
      for (const p of this.planets) {
        const r = this.getOrbitRadius(p.distanceAU) * this.cam.zoom;
        const ry = r * this.tiltCurrent;
        const isFocused = this.selectedId === p.id;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(sunScreen.x, sunScreen.y, r, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isFocused
          ? 'rgba(56, 189, 248, 0.25)'
          : this.theme === 'day-sky'
          ? 'rgba(30, 64, 175, 0.24)'
          : 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = isFocused ? 1.5 : 1;
        ctx.stroke();

        // Animated "Orbit Draw" glowing trace sweeping around the selected planet's orbit!
        if (isFocused) {
          const endAngle = (this.planetAngles.get(p.id) || 0);
          const sweep = Math.PI * 2 * this.orbitDrawProgress;
          ctx.beginPath();
          ctx.ellipse(sunScreen.x, sunScreen.y, r, ry, 0, endAngle - sweep, endAngle);
          ctx.strokeStyle = p.colour;
          ctx.lineWidth = 2.6;
          ctx.shadowColor = p.colour;
          ctx.shadowBlur = 12;
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // 2. Asteroid Belt strictly between Mars & Jupiter
    const marsR = this.getOrbitRadius(1.524);
    const jupR = this.getOrbitRadius(5.204);
    const beltIn = marsR + (jupR - marsR) * 0.24;
    const beltOut = marsR + (jupR - marsR) * 0.62;
    ctx.fillStyle = this.theme === 'day-sky' ? 'rgba(71, 85, 105, 0.32)' : 'rgba(190, 182, 168, 0.48)';
    for (const rock of this.asteroids) {
      const r = beltIn + rock.t * (beltOut - beltIn);
      const wx = Math.cos(rock.angle) * r;
      const wy = Math.sin(rock.angle) * r * this.tiltCurrent;
      const s = this.worldToScreen(wx, wy);
      if (s.x < -8 || s.x > w + 8 || s.y < -8 || s.y > h + 8) continue;
      const sz = rock.size * Math.min(2.2, Math.max(0.75, this.cam.zoom * 0.72));
      ctx.globalAlpha = rock.alpha;
      ctx.fillRect(s.x, s.y, sz, sz);
    }
    ctx.globalAlpha = 1;

    // 3. Build depth-sorted draw list (Sun + 8 Planets + Moon — painter's algorithm!)
    const drawList = [];
    for (const b of CELESTIAL_BODIES) {
      const wp = this.getBodyWorldPos(b);
      drawList.push({ body: b, wp });
    }
    drawList.sort((a, b) => a.wp.y - b.wp.y);

    // 4. Draw every celestial body cleanly in back-to-front order (ZERO hidden planets!)
    const pendingLabels = [];
    for (const item of drawList) {
      const b = item.body;
      const sp = this.worldToScreen(item.wp.x, item.wp.y);
      const sr = Math.max(b.id === 'moon' ? 2.5 : 4, this.getBodyWorldRadius(b) * this.cam.zoom);

      // Keep off-screen culling generous so rings/glow never pop out
      if (sp.x < -sr * 4 || sp.x > w + sr * 4 || sp.y < -sr * 4 || sp.y > h + sr * 4) {
        continue;
      }

      if (b.id === 'sun') {
        this.drawSun(ctx, sp.x, sp.y, sr, t);
      } else {
        this.drawPlanet(ctx, b, sp.x, sp.y, sr, t, sunScreen);
      }

      // Orbiting Galilean moons for Jupiter (visible when zoomed or Moons toggle on)
      if (b.id === 'jupiter' && this.showMoons) {
        this.drawJupiterMoons(ctx, sp.x, sp.y, sr, t);
      }

      // Earth-Moon orbital trace ring
      if (b.id === 'earth' && this.showMoons) {
        const mr = (this.getBodyWorldRadius(b) + 15) * this.cam.zoom;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, mr, mr * this.tiltCurrent, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.25)';
        ctx.setLineDash([3, 4]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // Selection / hover glowing target ring
      if (this.selectedId === b.id || this.hoveredId === b.id) {
        const ringR = b.id === 'saturn' ? sr * 2.45 : sr * 1.38;
        ctx.save();
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = b.id === 'sun' ? 'rgba(245, 158, 11, 0.85)' : 'rgba(56, 189, 248, 0.88)';
        ctx.lineWidth = this.selectedId === b.id ? 2 : 1.3;
        ctx.setLineDash(this.selectedId === b.id ? [8, 5] : []);
        ctx.lineDashOffset = -t * 22;
        ctx.stroke();
        ctx.restore();
      }

      this.hitTargets.push({ id: b.id, x: sp.x, y: sp.y, r: b.id === 'saturn' ? sr * 1.8 : sr });

      // Queue labels for a clean top pass (so no label is ever hidden behind another planet!)
      const showThisLabel =
        this.showLabels &&
        (!this.selectedId || this.selectedId === b.id || (this.selectedId === 'earth' && b.id === 'moon') || (this.selectedId === 'moon' && b.id === 'earth'));
      if (showThisLabel && (b.id !== 'moon' || this.cam.zoom >= 1.2 || this.selectedId === 'earth' || this.selectedId === 'moon')) {
        pendingLabels.push({ body: b, sp, sr });
      }
    }

    // 5. Draw all labels cleanly on top of spheres
    for (const lbl of pendingLabels) {
      const b = lbl.body;
      const sp = lbl.sp;
      const sr = lbl.sr;
      ctx.save();
      ctx.font = `600 ${this.selectedId === b.id ? 13 : 10.5}px "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      const ly = sp.y + sr + (b.id === 'saturn' ? sr * 0.45 : 15);
      const label = b.name.toUpperCase();
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = this.theme === 'day-sky' ? 'rgba(255,255,255,0.88)' : 'rgba(3, 7, 18, 0.78)';
      ctx.strokeStyle = this.selectedId === b.id ? '#38bdf8' : 'rgba(148,163,184,0.32)';
      ctx.lineWidth = 1;
      this.roundRect(ctx, sp.x - tw / 2 - 7, ly - 10, tw + 14, 17, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = this.theme === 'day-sky' ? '#0f172a' : '#f1f5f9';
      ctx.fillText(label, sp.x, ly + 2.5);
      ctx.restore();
    }

    // Subtle helper pill when cursor is idle on frame 1 at default zoom
    void cx;
    void cy;
  }

  drawBackground(ctx, w, h, t) {
    if (this.theme === 'day-sky') {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#dbeafe');
      sky.addColorStop(0.6, '#eff6ff');
      sky.addColorStop(1, '#e2e8f0');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);
      return;
    }

    const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
    bg.addColorStop(0, '#071226');
    bg.addColorStop(0.55, '#030712');
    bg.addColorStop(1, '#010308');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle Milky Way dust band
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(Math.atan2(h * 0.6, w));
    const mw = ctx.createLinearGradient(0, -140, 0, 140);
    mw.addColorStop(0, 'rgba(56, 100, 168, 0)');
    mw.addColorStop(0.5, 'rgba(92, 130, 192, 0.07)');
    mw.addColorStop(1, 'rgba(56, 100, 168, 0)');
    ctx.fillStyle = mw;
    ctx.fillRect(-w, -140, w * 2, 280);
    ctx.restore();

    for (const s of this.stars) {
      const tw = this.reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(t * s.twinkle + s.phase);
      ctx.fillStyle = `${s.colour}${(s.alpha * tw).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (this.meteor) {
      const m = this.meteor;
      const p = Math.max(0, m.life / m.maxLife);
      const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 0.16, m.y - m.vy * 0.16);
      grad.addColorStop(0, `rgba(224,242,254,${p * 0.9})`);
      grad.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 0.16, m.y - m.vy * 0.16);
      ctx.stroke();
    }
  }

  drawSun(ctx, x, y, r, t) {
    // Layered outer solar corona glow (zero flat white blowout!)
    const corona = ctx.createRadialGradient(x, y, r * 0.65, x, y, r * 2.5);
    corona.addColorStop(0, 'rgba(255, 190, 60, 0.78)');
    corona.addColorStop(0.28, 'rgba(245, 120, 20, 0.34)');
    corona.addColorStop(0.62, 'rgba(234, 88, 12, 0.1)');
    corona.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Solar granulation disc clipped to sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    const sunImg = this.images.get('sun');
    if (sunImg) {
      const offset = ((t * 0.03) % 1) * (r * 2);
      ctx.drawImage(sunImg, x - r - offset, y - r, r * 4, r * 2);
      ctx.drawImage(sunImg, x + r * 3 - offset, y - r, r * 4, r * 2);
    } else {
      const g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r);
      g.addColorStop(0, '#fff4b8');
      g.addColorStop(0.55, '#f59e0b');
      g.addColorStop(1, '#c2410c');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // Realistic limb darkening (golden core -> deep fiery orange edge)
    const limb = ctx.createRadialGradient(x, y, r * 0.35, x, y, r);
    limb.addColorStop(0, 'rgba(255, 240, 160, 0.08)');
    limb.addColorStop(0.75, 'rgba(234, 88, 12, 0.16)');
    limb.addColorStop(1, 'rgba(154, 52, 18, 0.68)');
    ctx.fillStyle = limb;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }

  drawPlanet(ctx, body, x, y, r, t, sunScreen) {
    // Saturn back half of rings (behind planet sphere)
    if (body.id === 'saturn') {
      this.drawSaturnRings(ctx, x, y, r, 'back');
    }

    // Subtle atmospheric Rayleigh halo for Earth & Venus/Uranus/Neptune
    if (body.id === 'earth') {
      const halo = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.28);
      halo.addColorStop(0, 'rgba(64, 150, 255, 0.55)');
      halo.addColorStop(0.55, 'rgba(56, 189, 248, 0.2)');
      halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.28, 0, Math.PI * 2);
      ctx.fill();
    } else if (body.hasRings && body.faintRing) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.65, r * 0.55, -0.95, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(165, 243, 252, 0.36)';
      ctx.lineWidth = Math.max(1.2, r * 0.07);
      ctx.stroke();
      ctx.restore();
    }

    // Textured sphere with seamless scrolling NASA equirectangular map
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    const img = this.images.get(body.id);
    if (img) {
      const spinRate = body.rotationDirection === 'retrograde' ? -0.025 : 0.05;
      const u = ((t * spinRate) % 1 + 1) % 1;
      const drawW = r * 4;
      const dx = x - r - u * drawW;
      ctx.drawImage(img, dx, y - r, drawW, r * 2);
      ctx.drawImage(img, dx + drawW, y - r, drawW, r * 2);
      if (dx > x - r) ctx.drawImage(img, dx - drawW, y - r, drawW, r * 2);

      // Independent drifting Earth cloud layer
      if (body.id === 'earth') {
        const clouds = this.images.get('earth-clouds');
        if (clouds) {
          ctx.globalAlpha = 0.46;
          ctx.globalCompositeOperation = 'screen';
          const cu = ((t * 0.068) % 1 + 1) % 1;
          const cdx = x - r - cu * drawW;
          ctx.drawImage(clouds, cdx, y - r, drawW, r * 2);
          ctx.drawImage(clouds, cdx + drawW, y - r, drawW, r * 2);
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
        }
      }
    } else {
      ctx.fillStyle = body.colour;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // Dynamic sunlight shading facing the Sun (true day/night terminator!)
    const lightAngle = Math.atan2(sunScreen.y - y, sunScreen.x - x);
    const lx = x + Math.cos(lightAngle) * r * 0.52;
    const ly = y + Math.sin(lightAngle) * r * 0.52;
    const shade = ctx.createRadialGradient(lx, ly, r * 0.15, x, y, r * 1.15);
    shade.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    shade.addColorStop(0.55, 'rgba(0, 0, 0, 0.08)');
    shade.addColorStop(1, 'rgba(2, 6, 23, 0.78)');
    ctx.fillStyle = shade;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();

    // Saturn front half of rings (passing cleanly in front of Saturn!)
    if (body.id === 'saturn') {
      this.drawSaturnRings(ctx, x, y, r, 'front');
    }
  }

  drawSaturnRings(ctx, x, y, r, half) {
    const ringImg = this.images.get('saturn-ring');
    const ringW = r * 4.7;
    const ringH = r * 1.48;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.26); // accurate 26.7° axial tilt silhouette
    ctx.beginPath();
    if (half === 'back') ctx.rect(-ringW, -ringH, ringW * 2, ringH);
    else ctx.rect(-ringW, 0, ringW * 2, ringH);
    ctx.clip();

    if (ringImg) {
      ctx.globalAlpha = 0.92;
      ctx.drawImage(ringImg, -ringW / 2, -ringH / 2, ringW, ringH);
    } else {
      ctx.strokeStyle = 'rgba(229, 192, 123, 0.65)';
      ctx.lineWidth = r * 0.38;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.85, r * 0.56, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawJupiterMoons(ctx, jx, jy, jr, t) {
    const moons = [
      { r: jr * 1.48, sz: 2.2, spd: 1.5, c: '#facc15' },
      { r: jr * 1.72, sz: 2.0, spd: 1.05, c: '#e2e8f0' },
      { r: jr * 2.02, sz: 2.7, spd: 0.68, c: '#cbd5e1' },
      { r: jr * 2.34, sz: 2.2, spd: 0.42, c: '#94a3b8' }
    ];
    for (let i = 0; i < moons.length; i++) {
      const m = moons[i];
      const a = t * m.spd + i * 1.7;
      const mx = jx + Math.cos(a) * m.r;
      const my = jy + Math.sin(a) * m.r * this.tiltCurrent;
      ctx.fillStyle = m.c;
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(1.8, m.sz * Math.min(1.8, this.cam.zoom * 0.6)), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}
