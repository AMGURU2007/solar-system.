/**
 * Pure HTML5 2D Canvas Starfield, Milky Way Dust Band, Asteroid Belt & FPS Meter.
 * Zero external libraries. Respects prefers-reduced-motion and Day-Sky theme.
 */

const SPECTRAL_COLOURS = [
  'rgba(180, 208, 255,', // O/B blue-white
  'rgba(235, 242, 255,', // A white
  'rgba(255, 248, 232,', // F/G warm white
  'rgba(255, 224, 178,', // K soft orange
  'rgba(255, 198, 168,'  // M faint red
];

export class StarfieldCanvas {
  constructor(canvas, onFps) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onFps = onFps;

    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.stars = [];
    this.asteroids = [];
    this.meteor = null;

    this.theme = 'dark';
    this.paused = false;
    this.speed = 1;
    this.tiltFactor = 0.42; // matches CSS rotateX(~65deg) -> cos(65deg) ~ 0.42
    this.beltInnerPx = 180;
    this.beltOuterPx = 210;
    this.zoom = 1;
    this.showBelt = true;
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

    this.rafId = null;
    this.lastFrame = 0;
    this.fpsFrames = 0;
    this.fpsTimer = 0;
    this.lastMeteorTime = 0;

    this.resize();
    this.seedStars();
    this.seedAsteroids();
    window.addEventListener('resize', () => this.resize());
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
    const count = Math.min(340, Math.max(150, Math.floor((this.width * this.height) / 4200)));
    this.stars = [];
    for (let i = 0; i < count; i++) {
      // Cluster ~35% of stars along a subtle diagonal Milky Way band
      const inBand = i % 3 === 0;
      const x = Math.random();
      let y = Math.random();
      if (inBand) {
        const bandY = 0.18 + x * 0.65;
        y = Math.min(1, Math.max(0, bandY + (Math.random() - 0.5) * 0.24));
      }
      const colour = SPECTRAL_COLOURS[Math.floor(Math.random() * SPECTRAL_COLOURS.length)];
      this.stars.push({
        x,
        y,
        r: Math.random() < 0.08 ? 1.65 : Math.random() * 1.15 + 0.3,
        alpha: Math.random() * 0.62 + 0.25,
        twinkleSpeed: Math.random() * 1.8 + 0.4,
        phase: Math.random() * Math.PI * 2,
        colour
      });
    }
  }

  seedAsteroids() {
    this.asteroids = [];
    for (let i = 0; i < 240; i++) {
      this.asteroids.push({
        angle: Math.random() * Math.PI * 2,
        t: Math.random(), // normalized [0..1] between inner & outer belt radius
        size: Math.random() * 1.35 + 0.55,
        alpha: Math.random() * 0.45 + 0.22,
        speed: 0.015 + Math.random() * 0.018
      });
    }
  }

  setConfig(opts = {}) {
    if (opts.theme !== undefined) this.theme = opts.theme;
    if (opts.paused !== undefined) this.paused = opts.paused;
    if (opts.speed !== undefined) this.speed = opts.speed;
    if (opts.tiltFactor !== undefined) this.tiltFactor = opts.tiltFactor;
    if (opts.beltInnerPx !== undefined) this.beltInnerPx = opts.beltInnerPx;
    if (opts.beltOuterPx !== undefined) this.beltOuterPx = opts.beltOuterPx;
    if (opts.zoom !== undefined) this.zoom = opts.zoom;
    if (opts.showBelt !== undefined) this.showBelt = opts.showBelt;
  }

  start() {
    if (this.rafId !== null) return;
    this.lastFrame = performance.now();
    const tick = (now) => {
      const rawDt = (now - this.lastFrame) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      this.lastFrame = now;

      this.draw(now / 1000, dt);

      this.fpsFrames += 1;
      this.fpsTimer += rawDt;
      if (this.fpsTimer >= 0.6) {
        const fps = Math.round(this.fpsFrames / this.fpsTimer);
        this.onFps?.(Math.min(fps, 144));
        this.fpsFrames = 0;
        this.fpsTimer = 0;
      }

      if (!this.reducedMotion) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  draw(t, dt) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    if (this.theme === 'day-sky') {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#dbeafe');
      sky.addColorStop(0.55, '#eff6ff');
      sky.addColorStop(1, '#e2e8f0');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Subtle observatory coordinate dots
      ctx.fillStyle = 'rgba(30, 64, 175, 0.12)';
      for (let i = 0; i < this.stars.length; i += 2) {
        const s = this.stars[i];
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    // Deep obsidian cosmic background
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
    bg.addColorStop(0, '#071124');
    bg.addColorStop(0.55, '#030712');
    bg.addColorStop(1, '#010308');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle Milky Way glow band
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(Math.atan2(h * 0.6, w));
    const mw = ctx.createLinearGradient(0, -140, 0, 140);
    mw.addColorStop(0, 'rgba(56, 100, 168, 0)');
    mw.addColorStop(0.5, 'rgba(92, 130, 192, 0.065)');
    mw.addColorStop(1, 'rgba(56, 100, 168, 0)');
    ctx.fillStyle = mw;
    ctx.fillRect(-w, -140, w * 2, 280);
    ctx.restore();

    // Spectral twinkling stars
    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const twinkle = this.reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(t * s.twinkleSpeed + s.phase);
      const a = (s.alpha * twinkle).toFixed(3);
      ctx.fillStyle = `${s.colour}${a})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle rocky Asteroid Belt strictly between Mars & Jupiter
    if (this.showBelt && this.beltOuterPx > this.beltInnerPx) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const stepFactor = this.paused || this.reducedMotion ? 0 : Math.min(this.speed, 120) * dt * 0.12;
      for (let i = 0; i < this.asteroids.length; i++) {
        const rock = this.asteroids[i];
        rock.angle += rock.speed * stepFactor;
        const r = (this.beltInnerPx + rock.t * (this.beltOuterPx - this.beltInnerPx)) * this.zoom;
        const x = cx + Math.cos(rock.angle) * r;
        const y = cy + Math.sin(rock.angle) * r * this.tiltFactor;
        if (x < -10 || x > w + 10 || y < -10 || y > h + 10) continue;
        ctx.fillStyle = `rgba(182, 173, 160, ${rock.alpha})`;
        ctx.fillRect(x, y, rock.size * Math.max(0.85, this.zoom * 0.75), rock.size * Math.max(0.85, this.zoom * 0.75));
      }
    }

    // Rare gentle shooting star
    if (!this.reducedMotion) {
      if (!this.meteor && t - this.lastMeteorTime > 9 && Math.random() < 0.015) {
        this.meteor = {
          x: Math.random() * w * 0.7 + w * 0.1,
          y: Math.random() * h * 0.35,
          vx: 380 + Math.random() * 180,
          vy: 150 + Math.random() * 90,
          life: 0.75,
          maxLife: 0.75
        };
        this.lastMeteorTime = t;
      }
      if (this.meteor) {
        const m = this.meteor;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life -= dt;
        const p = Math.max(0, m.life / m.maxLife);
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 0.16, m.y - m.vy * 0.16);
        grad.addColorStop(0, `rgba(224, 242, 254, ${p * 0.85})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 0.16, m.y - m.vy * 0.16);
        ctx.stroke();
        if (m.life <= 0) this.meteor = null;
      }
    }
  }
}
