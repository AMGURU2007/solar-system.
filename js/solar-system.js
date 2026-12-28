/* ==========================================================================
   SOLAR SYSTEM EXPLORER — Three.js 3D Engine & Landing Hero Controller
   Handles WebGL scene, OrbitControls, Raycasting, Moons, Asteroid Belt,
   Camera Fly-To, 3D-to-2D Labels, and Animation Pausing
   ========================================================================== */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  getPlanetTexture,
  getGlowTexture,
  getPlanetCanvas,
  getMilkyWayCanvas,
  createMilkyWayDomeMesh,
  createRealisticEarthMaterial,
  createAtmosphereMaterial,
  createPlanetaryRingMesh,
  drawShadedPlanet2D
} from './textures.js';

const SPEED_LEVELS = [0.5, 1, 2, 4];

/* ==========================================================================
   1. LANDING HERO ANIMATED CANVAS CONTROLLER
   Renders twinkling starfield, sweeping glowing elliptical orbit arcs,
   partial blazing top-right Sun, and floating textured clickable planets.
   ========================================================================== */
export class HeroSceneController {
  constructor(canvas, sunCanvas, tooltipEl, bodies, onPlanetClick) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sunCanvas = sunCanvas;
    this.sunCtx = sunCanvas ? sunCanvas.getContext('2d') : null;
    this.tooltipEl = tooltipEl;
    this.bodies = bodies;
    this.onPlanetClick = onPlanetClick;

    this.running = false;
    this.rafId = null;
    this.time = 0;
    this.hoveredId = null;
    this.mouseX = -999;
    this.mouseY = -999;

    this.stars = Array.from({ length: 170 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.45 + 0.35,
      twinkle: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 1.8,
      hue: Math.random() > 0.78 ? '#7dd3fc' : Math.random() > 0.85 ? '#fde68a' : '#ffffff'
    }));

    // Floating planets arranged artistically along sweeping orbital arcs
    this.floatingSpecs = [
      { id: 'mercury', arcRx: 0.25, arcRy: 0.22, angle: 2.38, r: 10, color: '#94A3B8', speed: 0.025 },
      { id: 'venus',   arcRx: 0.34, arcRy: 0.3,  angle: 1.98, r: 15, color: '#FBBF24', speed: 0.018 },
      { id: 'earth',   arcRx: 0.45, arcRy: 0.4,  angle: 2.66, r: 22, color: '#38BDF8', speed: 0.014 },
      { id: 'mars',    arcRx: 0.55, arcRy: 0.49, angle: 2.15, r: 15, color: '#F97316', speed: 0.011 },
      { id: 'jupiter', arcRx: 0.7,  arcRy: 0.62, angle: 2.94, r: 34, color: '#D97706', speed: 0.008 },
      { id: 'saturn',  arcRx: 0.83, arcRy: 0.74, angle: 2.46, r: 27, color: '#EAB308', speed: 0.006 },
      { id: 'uranus',  arcRx: 0.94, arcRy: 0.84, angle: 2.02, r: 18, color: '#67E8F9', speed: 0.0045 },
      { id: 'neptune', arcRx: 1.04, arcRy: 0.93, angle: 2.75, r: 19, color: '#3B82F6', speed: 0.0038 }
    ];

    this.projectedPlanets = [];
    this.bindEvents();
    this.resize();
  }

  bindEvents() {
    this._onResize = () => this.resize();
    this._onMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;
      this.updateHover();
    };
    this._onClick = () => {
      if (this.hoveredId && this.onPlanetClick) {
        this.onPlanetClick(this.hoveredId);
      }
    };
    this._onLeave = () => {
      this.mouseX = -999;
      this.mouseY = -999;
      this.hoveredId = null;
      this.tooltipEl?.classList.remove('visible');
    };

    window.addEventListener('resize', this._onResize);
    this.canvas.addEventListener('mousemove', this._onMove);
    this.canvas.addEventListener('click', this._onClick);
    this.canvas.addEventListener('mouseleave', this._onLeave);
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.width = w;
    this.height = h;
  }

  updateHover() {
    let found = null;
    for (const p of this.projectedPlanets) {
      const dist = Math.hypot(this.mouseX - p.x, this.mouseY - p.y);
      if (dist <= p.r + 12) {
        found = p;
        break;
      }
    }
    if (found) {
      this.hoveredId = found.id;
      this.canvas.style.cursor = 'pointer';
      const body = this.bodies.find((b) => b.id === found.id);
      if (this.tooltipEl && body) {
        this.tooltipEl.textContent = `${body.name} · Click to Explore`;
        this.tooltipEl.style.left = `${found.x}px`;
        this.tooltipEl.style.top = `${found.y - found.r}px`;
        this.tooltipEl.classList.add('visible');
      }
    } else {
      this.hoveredId = null;
      this.canvas.style.cursor = 'default';
      this.tooltipEl?.classList.remove('visible');
    }
  }

  drawSunOrb() {
    if (!this.sunCtx || !this.sunCanvas) return;
    const ctx = this.sunCtx;
    const s = this.sunCanvas.width;
    ctx.clearRect(0, 0, s, s);
    drawShadedPlanet2D(ctx, s / 2, s / 2, s * 0.36, 'sun', {
      rotationOffset: this.time * 0.008,
      isSun: true
    });
  }

  renderFrame() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    // Rich Milky Way & nebula backdrop (Corner 1 design — never flat black!)
    if (!this.milkyWayBg) {
      this.milkyWayBg = getMilkyWayCanvas();
    }
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.drawImage(this.milkyWayBg, 0, 0, w, h);
    ctx.restore();

    // Subtle deep-space vignette & cyan ambient glow
    const neb = ctx.createRadialGradient(w * 0.22, h * 0.68, 20, w * 0.22, h * 0.68, w * 0.48);
    neb.addColorStop(0, 'rgba(56, 189, 248, 0.11)');
    neb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    // Twinkling stars
    for (const st of this.stars) {
      const alpha = 0.28 + Math.sin(this.time * st.speed + st.twinkle) * 0.35 + 0.25;
      ctx.globalAlpha = Math.max(0.08, Math.min(0.95, alpha));
      ctx.fillStyle = st.hue;
      ctx.beginPath();
      ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Origin near top-right blazing partial sun
    const ox = w * 0.96;
    const oy = h * 0.05;
    const baseSpan = Math.max(w, h);
    const scaleFactor = w < 640 ? 0.68 : 1;

    this.projectedPlanets = [];

    // Draw thin glowing elliptical orbit arcs
    for (const spec of this.floatingSpecs) {
      const rx = baseSpan * spec.arcRx * scaleFactor;
      const ry = baseSpan * spec.arcRy * scaleFactor;
      const isHovered = this.hoveredId === spec.id;

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(-0.18);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isHovered ? 'rgba(56, 189, 248, 0.55)' : 'rgba(125, 211, 252, 0.14)';
      ctx.lineWidth = isHovered ? 1.6 : 1;
      ctx.stroke();

      // Planet position along arc (oscillates subtly so composition stays balanced!)
      const angle = spec.angle + Math.sin(this.time * spec.speed * 10) * 0.08;
      const pxLocal = Math.cos(angle) * rx;
      const pyLocal = Math.sin(angle) * ry;
      ctx.restore();

      const cosR = Math.cos(-0.18);
      const sinR = Math.sin(-0.18);
      const px = ox + pxLocal * cosR - pyLocal * sinR;
      const py = oy + pxLocal * sinR + pyLocal * cosR;
      const pr = spec.r * (w < 640 ? 0.72 : 1) * (isHovered ? 1.15 : 1);

      // Draw planet on canvas if reasonably inside viewport
      if (px > -80 && px < w + 80 && py > -80 && py < h + 80) {
        drawShadedPlanet2D(ctx, px, py, pr, spec.id, {
          rotationOffset: this.time * 0.03 + spec.arcRx,
          lightAngle: -0.58,
          atmosphereColor: spec.color
        });
        this.projectedPlanets.push({ id: spec.id, x: px, y: py, r: pr });

        // Reference 1 pointer line + uppercase pill label for showcase worlds
        if (['earth', 'mars', 'jupiter', 'saturn'].includes(spec.id) && w >= 768) {
          const lx = px + pr + 18;
          const ly = py + pr * 0.68 + 14;
          ctx.save();
          ctx.strokeStyle = isHovered ? 'rgba(56, 189, 248, 0.9)' : 'rgba(148, 163, 184, 0.45)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px + pr * 0.72, py + pr * 0.56);
          ctx.lineTo(lx, ly);
          ctx.stroke();

          ctx.fillStyle = isHovered ? '#38bdf8' : 'rgba(203, 213, 225, 0.8)';
          ctx.beginPath();
          ctx.arc(px + pr * 0.72, py + pr * 0.56, 2.5, 0, Math.PI * 2);
          ctx.fill();

          const label = spec.id.toUpperCase();
          ctx.font = '600 10px Space Grotesk, sans-serif';
          const tw = ctx.measureText(label).width;
          ctx.fillStyle = isHovered ? 'rgba(10, 26, 56, 0.95)' : 'rgba(10, 18, 38, 0.72)';
          ctx.strokeStyle = isHovered ? 'rgba(56, 189, 248, 0.8)' : 'rgba(148, 163, 184, 0.35)';
          ctx.beginPath();
          ctx.roundRect(lx, ly - 10, tw + 16, 20, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(label, lx + 8, ly + 3.5);
          ctx.restore();
        }
      }
    }

    this.drawSunOrb();
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.time += 0.016;
      this.renderFrame();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}

/* ==========================================================================
   2. MAIN 3D SOLAR SYSTEM EXPLORER CONTROLLER (Three.js + OrbitControls)
   ========================================================================== */
export class SolarSystem3D {
  constructor(container, labelsLayer, bodies, prefs, callbacks = {}) {
    this.container = container;
    this.labelsLayer = labelsLayer;
    this.bodies = bodies;
    this.callbacks = callbacks;

    this.prefs = {
      showOrbits: prefs?.showOrbits ?? true,
      showLabels: prefs?.showLabels ?? true,
      showBelt: prefs?.showBelt ?? true,
      showAtmosphere: prefs?.showAtmosphere ?? true,
      simSpeed: prefs?.simSpeed ?? 1
    };

    this.isPlaying = true;
    this.isRunning = false;
    this.rafId = null;
    this.selectedId = null;
    this.hoveredId = null;
    this.speedIndex = Math.max(0, SPEED_LEVELS.indexOf(this.prefs.simSpeed));
    this.simSpeed = typeof this.prefs.simSpeed === 'number' ? this.prefs.simSpeed : (SPEED_LEVELS[this.speedIndex] || 1);
    this.scaleMode = prefs?.scaleMode === 'scientific' ? 'scientific' : 'illustrative';
    this.reticleEl = document.getElementById('target-reticle');
    this.reticleLabelEl = document.getElementById('target-reticle-label');

    this.defaultCamPos = new THREE.Vector3(0, 44, 96);
    this.defaultTarget = new THREE.Vector3(0, 0, 0);
    this.flyTargetPos = null;
    this.flyLookTarget = null;
    this.isFlying = false;
    this.followOffset = null;

    this.planetEntries = new Map();
    this.clickableMeshes = [];
    this.orbitLines = [];
    this.atmosphereMeshes = [];
    this.labelEls = new Map();
    this.moonPivots = [];
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = new THREE.Vector2();
    this.clock = new THREE.Clock();

    this.initScene();
    this.buildStarfield();
    this.buildBodies();
    this.buildAsteroidBelt();
    this.buildLabels();
    this.bindEvents();
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#020510');
    this.scene.add(createMilkyWayDomeMesh(380));

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(46, w / h, 0.2, 950);
    this.camera.position.copy(this.defaultCamPos);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'default' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);
    this._frameCounter = 0;

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.minDistance = 3.2;
    this.controls.maxDistance = 210;
    this.controls.target.copy(this.defaultTarget);

    // Cancel camera fly-to when user manually interacts
    this.controls.addEventListener('start', () => {
      this.isFlying = false;
      this.followOffset = null;
    });

    // Lighting: warm strong Sun point light + gentle ambient fill so night sides stay subtly legible
    const ambient = new THREE.AmbientLight('#8fb4f8', 0.26);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#c4d9ff', '#0a1026', 0.22);
    this.scene.add(hemi);

    const sunLight = new THREE.PointLight('#fff4dc', 3.4, 340, 0.48);
    sunLight.position.set(0, 0, 0);
    this.scene.add(sunLight);
  }

  buildStarfield() {
    const count = 1500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#bae6fd'),
      new THREE.Color('#fde68a'),
      new THREE.Color('#c7d2fe')
    ];

    for (let i = 0; i < count; i++) {
      const r = 180 + Math.random() * 280;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      // Slight Milky Way clustering near equatorial plane
      const bandBias = Math.random() > 0.62 ? (phi - Math.PI / 2) * 0.28 + Math.PI / 2 : phi;
      positions[i * 3] = r * Math.sin(bandBias) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(bandBias);
      positions[i * 3 + 2] = r * Math.sin(bandBias) * Math.sin(theta);

      const c = palette[Math.floor(Math.random() * palette.length)];
      const dim = 0.48 + Math.random() * 0.52;
      colors[i * 3] = c.r * dim;
      colors[i * 3 + 1] = c.g * dim;
      colors[i * 3 + 2] = c.b * dim;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 1.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    this.starfield = new THREE.Points(geo, mat);
    this.scene.add(this.starfield);
  }

  buildBodies() {
    const startAngles = {
      mercury: 0.4,
      venus: 1.8,
      earth: 0.95,
      mars: 2.55,
      jupiter: 4.15,
      saturn: 5.2,
      uranus: 3.15,
      neptune: 0.15
    };

    for (const body of this.bodies) {
      const orbitPivot = new THREE.Group();
      this.scene.add(orbitPivot);

      const bodyGroup = new THREE.Group();
      const angle = startAngles[body.id] ?? Math.random() * Math.PI * 2;
      bodyGroup.position.set(
        Math.cos(angle) * body.orbitRadius,
        0,
        Math.sin(angle) * body.orbitRadius
      );
      orbitPivot.add(bodyGroup);

      // Orbit ring line for planets
      if (body.orbitRadius > 0) {
        const segments = 112;
        const pts = [];
        for (let i = 0; i <= segments; i++) {
          const t = (i / segments) * Math.PI * 2;
          pts.push(new THREE.Vector3(Math.cos(t) * body.orbitRadius, 0, Math.sin(t) * body.orbitRadius));
        }
        const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const orbitMat = new THREE.LineBasicMaterial({
          color: '#38bdf8',
          transparent: true,
          opacity: 0.22
        });
        const orbitLine = new THREE.Line(orbitGeo, orbitMat);
        orbitLine.visible = this.prefs.showOrbits;
        this.scene.add(orbitLine);
        this.orbitLines.push({ line: orbitLine, id: body.id });
      }

      // Sphere geometry + optimized procedural material
      const sphereGeo = new THREE.SphereGeometry(body.sceneRadius, 36, 26);
      const tex = getPlanetTexture(body.id);
      let mesh;

      if (body.id === 'sun') {
        const sunMat = new THREE.MeshBasicMaterial({ map: tex });
        mesh = new THREE.Mesh(sphereGeo, sunMat);

        // Dual Solar Fresnel corona (inner bright rim + outer amber scattering halo)
        const coronaGeo = new THREE.SphereGeometry(body.sceneRadius * 1.12, 32, 24);
        const coronaMat = createAtmosphereMaterial('#f59e0b', 0.96, 2.2, false);
        const corona = new THREE.Mesh(coronaGeo, coronaMat);
        corona.visible = this.prefs.showAtmosphere;
        bodyGroup.add(corona);
        this.atmosphereMeshes.push(corona);

        const outerCoronaGeo = new THREE.SphereGeometry(body.sceneRadius * 1.28, 28, 20);
        const outerCoronaMat = createAtmosphereMaterial('#ea580c', 0.72, 2.8, true);
        const outerCorona = new THREE.Mesh(outerCoronaGeo, outerCoronaMat);
        outerCorona.visible = this.prefs.showAtmosphere;
        bodyGroup.add(outerCorona);
        this.atmosphereMeshes.push(outerCorona);

        // Soft additive flare glow sprite
        const glowMat = new THREE.SpriteMaterial({
          map: getGlowTexture('#F59E0B', 'sun-glow'),
          color: '#ffbe66',
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.9
        });
        const sprite = new THREE.Sprite(glowMat);
        sprite.scale.set(body.sceneRadius * 4.6, body.sceneRadius * 4.6, 1);
        bodyGroup.add(sprite);
        this.sunGlowSprite = sprite;
      } else if (body.id === 'earth') {
        // Photorealistic GLSL Earth shader: day/night terminator, ocean specular glint,
        // warm sunset edge & land-locked golden night city lights!
        const earthMat = createRealisticEarthMaterial(new THREE.Vector3(-1, 0.2, 0));
        mesh = new THREE.Mesh(sphereGeo, earthMat);
        this.earthShaderMat = earthMat;
      } else {
        const mat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: body.category === 'Terrestrial' ? 0.82 : 0.68,
          metalness: 0.04
        });
        mesh = new THREE.Mesh(sphereGeo, mat);
      }

      mesh.userData = { planetId: body.id };
      const tiltGroup = new THREE.Group();
      tiltGroup.rotation.z = THREE.MathUtils.degToRad(body.axialTilt || 0);
      tiltGroup.add(mesh);
      bodyGroup.add(tiltGroup);
      this.clickableMeshes.push(mesh);

      // Earth drifting cloud deck
      let cloudMesh = null;
      if (body.id === 'earth') {
        const cloudGeo = new THREE.SphereGeometry(body.sceneRadius * 1.018, 32, 22);
        const cloudMat = new THREE.MeshStandardMaterial({
          map: getPlanetTexture('earth-clouds'),
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
          roughness: 0.95
        });
        cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
        tiltGroup.add(cloudMesh);
      }

      // Dual-layer realistic atmospheric glow (FrontSide Fresnel rim + BackSide outer halo + subtle sprite)
      if (body.hasAtmosphere && body.id !== 'sun') {
        const atmoColor = body.atmosphereColor || '#38bdf8';
        const isEarth = body.id === 'earth';

        const atmoGeo = new THREE.SphereGeometry(body.sceneRadius * (isEarth ? 1.065 : 1.055), 28, 20);
        const atmoMat = createAtmosphereMaterial(
          atmoColor,
          isEarth ? 0.95 : 0.48,
          isEarth ? 2.8 : 3.6,
          false,
          isEarth ? new THREE.Vector3(-1, 0.2, 0) : null
        );
        const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
        atmoMesh.visible = this.prefs.showAtmosphere;
        tiltGroup.add(atmoMesh);
        this.atmosphereMeshes.push(atmoMesh);

        // Outer soft scattering halo (Earth shifts warm amber on the sunset terminator!)
        const haloGeo = new THREE.SphereGeometry(body.sceneRadius * (isEarth ? 1.18 : 1.13), 24, 18);
        const haloMat = createAtmosphereMaterial(
          atmoColor,
          isEarth ? 0.92 : 0.42,
          isEarth ? 2.75 : 3.4,
          true,
          isEarth ? new THREE.Vector3(-1, 0.2, 0) : null
        );
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        haloMesh.visible = this.prefs.showAtmosphere;
        tiltGroup.add(haloMesh);
        this.atmosphereMeshes.push(haloMesh);
        if (isEarth) {
          this.earthAtmoMats = [atmoMat, haloMat];
        }

        // Subtle additive glow sprite for crisp visibility from afar
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
          map: getGlowTexture(atmoColor, `glow-${body.id}`),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: isEarth ? 0.56 : 0.34
        }));
        const gScale = body.sceneRadius * (isEarth ? 3.2 : 2.75);
        sprite.scale.set(gScale, gScale, 1);
        sprite.visible = this.prefs.showAtmosphere;
        bodyGroup.add(sprite);
        this.atmosphereMeshes.push(sprite);
      }

      // Rings (Saturn & Uranus with analytical curved planet shadow shader!)
      let ringMesh = null;
      if (body.hasRings) {
        ringMesh = createPlanetaryRingMesh(
          body.sceneRadius * body.ringInnerRatio,
          body.sceneRadius * body.ringOuterRatio,
          body.id === 'saturn' ? 'saturn' : 'uranus',
          body.sceneRadius
        );
        tiltGroup.add(ringMesh);
      }

      // Orbiting Moons for visual richness
      this.attachMoons(body, bodyGroup);

      // Invisible slightly larger hitbox sphere for effortless small-planet clicking
      if (body.sceneRadius < 1.35 && body.id !== 'sun') {
        const hitGeo = new THREE.SphereGeometry(body.sceneRadius * 1.75, 16, 12);
        const hitMat = new THREE.MeshBasicMaterial({ visible: false });
        const hitMesh = new THREE.Mesh(hitGeo, hitMat);
        hitMesh.userData = { planetId: body.id };
        bodyGroup.add(hitMesh);
        this.clickableMeshes.push(hitMesh);
      }

      this.planetEntries.set(body.id, {
        body,
        orbitPivot,
        bodyGroup,
        tiltGroup,
        mesh,
        cloudMesh,
        ringMesh,
        angle
      });
    }
  }

  attachMoons(body, bodyGroup) {
    const moonConfigs = {
      earth: [{ dist: 2.35, r: 0.27, speed: 0.85, color: '#cbd5e1', tex: 'moon' }],
      jupiter: [
        { dist: 4.1, r: 0.2, speed: 1.05, color: '#facc15' },
        { dist: 4.9, r: 0.18, speed: 0.72, color: '#dbeafe' }
      ],
      saturn: [{ dist: 6.1, r: 0.28, speed: 0.52, color: '#f59e0b' }],
      neptune: [{ dist: 2.8, r: 0.2, speed: -0.68, color: '#bfdbfe' }]
    };
    const list = moonConfigs[body.id];
    if (!list) return;

    list.forEach((cfg, idx) => {
      const pivot = new THREE.Group();
      pivot.rotation.y = idx * 2.1;
      const geo = new THREE.SphereGeometry(cfg.r, 20, 16);
      const mat = cfg.tex
        ? new THREE.MeshStandardMaterial({ map: getPlanetTexture(cfg.tex), roughness: 0.9 })
        : new THREE.MeshStandardMaterial({ color: cfg.color, roughness: 0.82 });
      const moon = new THREE.Mesh(geo, mat);
      moon.position.set(cfg.dist, (idx % 2 === 0 ? 0.15 : -0.15), 0);
      pivot.add(moon);
      bodyGroup.add(pivot);
      this.moonPivots.push({ pivot, speed: cfg.speed });
    });
  }

  buildAsteroidBelt() {
    const count = 460;
    const geo = new THREE.DodecahedronGeometry(0.14, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      roughness: 0.92,
      metalness: 0.12
    });
    this.asteroidBelt = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const r = 32.2 + Math.random() * 4.2;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 1.9;
      dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      const s = 0.5 + Math.random() * 1.6;
      dummy.scale.set(s, s * (0.6 + Math.random() * 0.6), s);
      dummy.updateMatrix();
      this.asteroidBelt.setMatrixAt(i, dummy.matrix);
    }

    this.asteroidBelt.visible = this.prefs.showBelt;
    this.scene.add(this.asteroidBelt);
  }

  buildLabels() {
    this.labelsLayer.innerHTML = '';
    this.labelEls.clear();
    for (const body of this.bodies) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'planet-3d-label';
      el.textContent = body.name;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.focusPlanet(body.id, true);
      });
      this.labelsLayer.appendChild(el);
      this.labelEls.set(body.id, el);
    }
    this.labelsLayer.style.display = this.prefs.showLabels ? 'block' : 'none';
  }

  bindEvents() {
    this._onResize = () => this.resize();
    this._onPointerDown = (e) => {
      this.pointerDownPos.set(e.clientX, e.clientY);
    };
    this._onPointerMove = (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.clickableMeshes, false);
      const hitId = hits.length ? hits[0].object.userData.planetId : null;
      this.hoveredId = hitId;
      this.renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };
    this._onPointerUp = (e) => {
      const moved = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      if (moved > 6) return; // Ignore drags
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.clickableMeshes, false);
      if (hits.length) {
        const id = hits[0].object.userData.planetId;
        this.focusPlanet(id, true);
      }
    };

    window.addEventListener('resize', this._onResize);
    this.renderer.domElement.addEventListener('pointerdown', this._onPointerDown);
    this.renderer.domElement.addEventListener('pointermove', this._onPointerMove);
    this.renderer.domElement.addEventListener('pointerup', this._onPointerUp);
  }

  resize() {
    if (!this.renderer || !this.camera) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  focusPlanet(id, notify = true) {
    const entry = this.planetEntries.get(id);
    if (!entry) return;

    this.selectedId = id;
    const worldPos = new THREE.Vector3();
    entry.bodyGroup.getWorldPosition(worldPos);

    const dist = Math.max(entry.body.sceneRadius * (id === 'saturn' ? 4.8 : id === 'sun' ? 3.8 : 4.6), 4.8);
    // Offset slightly right so right-side telemetry drawer never hides the planet!
    const dir = new THREE.Vector3().subVectors(this.camera.position, worldPos);
    if (dir.lengthSq() < 0.01) dir.set(1, 0.45, 1);
    dir.y = Math.max(dir.y, 0.25);
    dir.normalize();

    this.followOffset = dir.multiplyScalar(dist);
    this.flyLookTarget = worldPos.clone();
    this.flyTargetPos = worldPos.clone().add(this.followOffset);
    this.isFlying = true;

    // Highlight active orbit ring and label
    for (const o of this.orbitLines) {
      o.line.material.opacity = o.id === id ? 0.65 : 0.18;
      o.line.material.color.set(o.id === id ? entry.body.accentColor : '#38bdf8');
    }
    for (const [lid, el] of this.labelEls.entries()) {
      el.classList.toggle('is-selected', lid === id);
    }

    if (notify && this.callbacks.onSelect) {
      this.callbacks.onSelect(entry.body);
    }
  }

  clearSelection() {
    this.selectedId = null;
    this.followOffset = null;
    this.reticleEl?.classList.add('d-none');
    for (const o of this.orbitLines) {
      o.line.material.opacity = 0.22;
      o.line.material.color.set('#38bdf8');
    }
    for (const el of this.labelEls.values()) {
      el.classList.remove('is-selected');
    }
    if (this.callbacks.onClearSelection) this.callbacks.onClearSelection();
  }

  resetView() {
    this.selectedId = null;
    this.followOffset = null;
    this.reticleEl?.classList.add('d-none');
    this.flyLookTarget = this.defaultTarget.clone();
    this.flyTargetPos = this.defaultCamPos.clone();
    this.isFlying = true;
    for (const o of this.orbitLines) {
      o.line.material.opacity = 0.22;
      o.line.material.color.set('#38bdf8');
    }
    for (const el of this.labelEls.values()) {
      el.classList.remove('is-selected');
    }
    if (this.callbacks.onClearSelection) this.callbacks.onClearSelection();
  }

  setSpeed(value) {
    const clamped = Math.max(0, Math.min(4, Number(value) || 0));
    this.simSpeed = clamped;
    return this.simSpeed;
  }

  setScaleMode(mode) {
    this.scaleMode = mode === 'scientific' ? 'scientific' : 'illustrative';
    const isSci = this.scaleMode === 'scientific';

    // Apply proportional radius & orbit scaling (Sun capped so Mercury stays visible)
    const sciRadiusMap = {
      sun: 9.8,
      mercury: 0.28,
      venus: 0.56,
      earth: 0.6,
      mars: 0.36,
      jupiter: 3.85,
      saturn: 3.22,
      uranus: 1.52,
      neptune: 1.48
    };
    const sciOrbitMap = {
      sun: 0,
      mercury: 14,
      venus: 19,
      earth: 24,
      mars: 31,
      jupiter: 48,
      saturn: 68,
      uranus: 90,
      neptune: 112
    };

    for (const [id, entry] of this.planetEntries.entries()) {
      const targetR = isSci ? (sciRadiusMap[id] ?? entry.body.sceneRadius) : entry.body.sceneRadius;
      const ratio = targetR / entry.body.sceneRadius;
      entry.tiltGroup.scale.setScalar(ratio);

      const targetOrbit = isSci ? (sciOrbitMap[id] ?? entry.body.orbitRadius) : entry.body.orbitRadius;
      entry.activeOrbitRadius = targetOrbit;
      entry.bodyGroup.position.set(
        Math.cos(entry.angle) * targetOrbit,
        0,
        Math.sin(entry.angle) * targetOrbit
      );

      const orbitEntry = this.orbitLines.find((o) => o.id === id);
      if (orbitEntry && entry.body.orbitRadius > 0) {
        const s = targetOrbit / entry.body.orbitRadius;
        orbitEntry.line.scale.setScalar(s);
      }
    }

    if (this.asteroidBelt) {
      this.asteroidBelt.scale.setScalar(isSci ? 1.18 : 1);
    }

    if (this.selectedId) {
      this.focusPlanet(this.selectedId, false);
    } else if (isSci) {
      this.flyLookTarget = this.defaultTarget.clone();
      this.flyTargetPos = new THREE.Vector3(0, 68, 148);
      this.isFlying = true;
    } else {
      this.flyLookTarget = this.defaultTarget.clone();
      this.flyTargetPos = this.defaultCamPos.clone();
      this.isFlying = true;
    }
    return this.scaleMode;
  }

  zoom(factor) {
    this.isFlying = false;
    const offset = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
    const len = THREE.MathUtils.clamp(offset.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    offset.setLength(len);
    this.camera.position.copy(this.controls.target).add(offset);
    if (this.followOffset) this.followOffset.copy(offset);
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  cycleSpeed() {
    this.speedIndex = (this.speedIndex + 1) % SPEED_LEVELS.length;
    this.simSpeed = SPEED_LEVELS[this.speedIndex];
    return this.simSpeed;
  }

  setPref(key, value) {
    this.prefs[key] = value;
    if (key === 'showOrbits') {
      this.orbitLines.forEach((o) => { o.line.visible = value; });
    } else if (key === 'showLabels') {
      this.labelsLayer.style.display = value ? 'block' : 'none';
    } else if (key === 'showBelt' && this.asteroidBelt) {
      this.asteroidBelt.visible = value;
    } else if (key === 'showAtmosphere') {
      this.atmosphereMeshes.forEach((m) => { m.visible = value; });
    }
  }

  cyclePlanet(delta = 1) {
    const ids = this.bodies.map((b) => b.id);
    const curIdx = this.selectedId ? ids.indexOf(this.selectedId) : -1;
    const nextIdx = (curIdx + delta + ids.length) % ids.length;
    this.focusPlanet(ids[nextIdx], true);
  }

  updateLabels() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const temp = new THREE.Vector3();

    this._frameCounter = (this._frameCounter || 0) + 1;
    const updateNonSelectedLabels = this._frameCounter % 2 === 0;

    // Update Cyan Targeting Reticle around selected planet via GPU transform3d
    if (this.reticleEl) {
      const selEntry = this.selectedId ? this.planetEntries.get(this.selectedId) : null;
      if (selEntry) {
        selEntry.bodyGroup.getWorldPosition(temp);
        const camDist = Math.max(1, this.camera.position.distanceTo(temp));
        temp.project(this.camera);
        if (temp.z > 1 || temp.z < -1) {
          this.reticleEl.classList.add('d-none');
        } else {
          const sx = (temp.x * 0.5 + 0.5) * w;
          const sy = (-temp.y * 0.5 + 0.5) * h;
          const rWorld = selEntry.body.sceneRadius * selEntry.tiltGroup.scale.x * (selEntry.body.hasRings ? 1.85 : 1.25);
          const pxSize = THREE.MathUtils.clamp((rWorld / camDist) * h * 1.18, 72, 240);
          this.reticleEl.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
          this.reticleEl.style.width = `${pxSize}px`;
          this.reticleEl.style.height = `${pxSize}px`;
          if (this.reticleLabelEl) this.reticleLabelEl.textContent = selEntry.body.name.toUpperCase();
          this.reticleEl.classList.remove('d-none');
        }
      } else {
        this.reticleEl.classList.add('d-none');
      }
    }

    if (!this.prefs.showLabels || !updateNonSelectedLabels) return;

    for (const [id, entry] of this.planetEntries.entries()) {
      const el = this.labelEls.get(id);
      if (!el) continue;

      entry.bodyGroup.getWorldPosition(temp);
      const scaleMul = entry.tiltGroup.scale.x || 1;
      temp.y += entry.body.sceneRadius * scaleMul + (id === 'sun' ? 1.8 : 0.85);
      temp.project(this.camera);

      const behind = temp.z > 1 || temp.z < -1;
      if (behind || this.selectedId === id) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        continue;
      }

      const sx = (temp.x * 0.5 + 0.5) * w;
      const sy = (-temp.y * 0.5 + 0.5) * h;
      if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
      } else {
        el.style.opacity = '0.84';
        el.style.pointerEvents = 'auto';
        el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -140%)`;
      }
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.resize();
    this.clock.getDelta();

    const animate = () => {
      if (!this.isRunning) return;
      this.rafId = requestAnimationFrame(animate);
      const dt = Math.min(this.clock.getDelta(), 0.05);
      const mult = this.isPlaying ? this.simSpeed : 0;

      // Update planets orbit, spin & dynamic real-time shader sun vectors
      const tmpSunDir = this._tmpSunDir || (this._tmpSunDir = new THREE.Vector3());
      const tmpWorldPos = this._tmpWorldPos || (this._tmpWorldPos = new THREE.Vector3());
      for (const entry of this.planetEntries.values()) {
        const b = entry.body;
        const orbR = entry.activeOrbitRadius ?? b.orbitRadius;
        if (orbR > 0 && mult > 0) {
          entry.angle += b.orbitSpeed * dt * 8 * mult;
          entry.bodyGroup.position.set(
            Math.cos(entry.angle) * orbR,
            0,
            Math.sin(entry.angle) * orbR
          );
        }
        entry.mesh.rotation.y += b.rotationSpeed * (this.isPlaying ? Math.max(0.5, this.simSpeed * 0.65) : 0.08);
        if (entry.cloudMesh) {
          entry.cloudMesh.rotation.y += b.rotationSpeed * 1.35 * (this.isPlaying ? 0.7 : 0.12);
        }
        // Keep Earth shader & Rayleigh sunset halo pointing directly at the Sun!
        if (b.id === 'earth' && this.earthShaderMat) {
          entry.bodyGroup.getWorldPosition(tmpWorldPos);
          tmpSunDir.copy(tmpWorldPos).negate().normalize();
          this.earthShaderMat.uniforms.uSunDirection.value.copy(tmpSunDir);
          if (this.earthAtmoMats) {
            this.earthAtmoMats[0].uniforms.uSunDirection.value.copy(tmpSunDir);
            this.earthAtmoMats[1].uniforms.uSunDirection.value.copy(tmpSunDir);
          }
        }
        // Keep analytical planet shadow aligned across Saturn/Uranus rings!
        if (entry.ringMesh?.material?.uniforms) {
          entry.bodyGroup.getWorldPosition(tmpWorldPos);
          tmpSunDir.copy(tmpWorldPos).negate().normalize();
          entry.ringMesh.material.uniforms.uPlanetCenter.value.copy(tmpWorldPos);
          entry.ringMesh.material.uniforms.uSunDirection.value.copy(tmpSunDir);
          entry.ringMesh.material.uniforms.uPlanetRadius.value = b.sceneRadius * (entry.tiltGroup.scale.x || 1);
        }
      }

      // Moons orbit
      for (const m of this.moonPivots) {
        m.pivot.rotation.y += m.speed * dt * (this.isPlaying ? this.simSpeed : 0.08);
      }

      // Asteroid belt gentle drift
      if (this.asteroidBelt && this.isPlaying) {
        this.asteroidBelt.rotation.y += dt * 0.015 * this.simSpeed;
      }

      // Subtle sun glow pulse
      if (this.sunGlowSprite) {
        const s = 27.2 + Math.sin(performance.now() * 0.0018) * 1.1;
        this.sunGlowSprite.scale.set(s, s, 1);
      }

      // Smooth camera tracking & fly-to
      if (this.selectedId) {
        const entry = this.planetEntries.get(this.selectedId);
        if (entry) {
          const targetWorld = new THREE.Vector3();
          entry.bodyGroup.getWorldPosition(targetWorld);
          if (this.isFlying && this.followOffset) {
            const desiredCam = targetWorld.clone().add(this.followOffset);
            this.controls.target.lerp(targetWorld, 0.08);
            this.camera.position.lerp(desiredCam, 0.065);
            if (this.camera.position.distanceTo(desiredCam) < 0.25 && this.controls.target.distanceTo(targetWorld) < 0.2) {
              this.isFlying = false;
            }
          } else {
            // Gently keep orbiting planet centered while user rotates
            const deltaTarget = targetWorld.clone().sub(this.controls.target);
            this.controls.target.add(deltaTarget);
            this.camera.position.add(deltaTarget);
          }
        }
      } else if (this.isFlying && this.flyTargetPos && this.flyLookTarget) {
        this.controls.target.lerp(this.flyLookTarget, 0.08);
        this.camera.position.lerp(this.flyTargetPos, 0.07);
        if (this.camera.position.distanceTo(this.flyTargetPos) < 0.35) {
          this.isFlying = false;
        }
      }

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this.updateLabels();
    };

    animate();
  }

  stop() {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}

/* ==========================================================================
   3. DETAIL VIEWPORT 3D CONTROLLER (Interactive Close-Up Planet Card)
   Supports 3 interactive modes: 'surface' | 'moon' | 'scale'
   ========================================================================== */
export class PlanetDetailViewport {
  constructor(container) {
    this.container = container;
    this.isRunning = false;
    this.rafId = null;
    this.mode = 'surface';
    this.currentBody = null;
    this.group = new THREE.Group();
    this.moonPivot = null;
    this.planetMesh = null;
    this.cloudMesh = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;
    this.scene = new THREE.Scene();
    this.scene.add(createMilkyWayDomeMesh(90));

    const w = this.container.clientWidth || 500;
    const h = this.container.clientHeight || 380;

    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 200);
    this.camera.position.set(0, 1.4, 6.4);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 14;

    const ambient = new THREE.AmbientLight('#93c5fd', 0.42);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff8eb', 2.4);
    keyLight.position.set(6, 3.5, 5);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 0.75);
    rimLight.position.set(-5, -2, -4);
    this.scene.add(rimLight);

    this.scene.add(this.group);

    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
  }

  clearGroup() {
    while (this.group.children.length) {
      const child = this.group.children[0];
      this.group.remove(child);
    }
    this.moonPivot = null;
    this.planetMesh = null;
    this.cloudMesh = null;
  }

  setBody(body, mode = this.mode) {
    this.init();
    this.currentBody = body;
    this.mode = mode;
    this.clearGroup();

    const baseR = body.hasRings ? 1.42 : 1.75;

    if (mode === 'scale') {
      // Visual side-by-side comparison vs Earth
      const isEarth = body.id === 'earth';
      const earthRefScale = body.id === 'sun' ? 0.14 : body.scaleRelativeToEarth > 3 ? 0.34 : 0.92;
      const targetScale = body.id === 'sun'
        ? 2.15
        : isEarth
          ? 1.15
          : Math.max(0.28, Math.min(2.05, earthRefScale * Math.pow(body.scaleRelativeToEarth, body.scaleRelativeToEarth > 2 ? 0.58 : 0.9)));

      const earthGeo = new THREE.SphereGeometry(earthRefScale, 40, 28);
      const earthMat = new THREE.MeshStandardMaterial({ map: getPlanetTexture('earth'), roughness: 0.75 });
      const earthMesh = new THREE.Mesh(earthGeo, earthMat);
      earthMesh.position.set(isEarth ? 0 : -Math.max(1.45, targetScale * 0.95 + earthRefScale * 0.7), 0, 0);
      this.group.add(earthMesh);

      if (!isEarth) {
        const bGeo = new THREE.SphereGeometry(targetScale, 48, 36);
        const bMat = body.id === 'sun'
          ? new THREE.MeshBasicMaterial({ map: getPlanetTexture('sun') })
          : new THREE.MeshStandardMaterial({ map: getPlanetTexture(body.id), roughness: 0.74 });
        const bMesh = new THREE.Mesh(bGeo, bMat);
        bMesh.position.set(Math.max(1.15, earthRefScale + targetScale * 0.65), 0, 0);
        if (body.hasRings) {
          bMesh.add(createPlanetaryRingMesh(targetScale * body.ringInnerRatio, targetScale * body.ringOuterRatio, body.id));
        }
        this.group.add(bMesh);
        this.planetMesh = bMesh;
      } else {
        this.planetMesh = earthMesh;
      }

      this.camera.position.set(0, 1.1, body.id === 'sun' ? 7.8 : 6.9);
      this.controls.target.set(0, 0, 0);
      this.controls.update();
      return;
    }

    // Surface or Moon View
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(body.id === 'venus' ? -12 : Math.min(35, body.axialTilt));

    const geo = new THREE.SphereGeometry(baseR, 40, 30);
    const detailSunDir = new THREE.Vector3(-0.78, 0.34, 0.56).normalize();
    const mat = body.id === 'sun'
      ? new THREE.MeshBasicMaterial({ map: getPlanetTexture('sun') })
      : body.id === 'earth'
        ? createRealisticEarthMaterial(detailSunDir)
        : new THREE.MeshStandardMaterial({
            map: getPlanetTexture(body.id),
            roughness: body.category === 'Terrestrial' ? 0.8 : 0.62,
            metalness: 0.04
          });

    const mesh = new THREE.Mesh(geo, mat);
    tiltGroup.add(mesh);
    this.planetMesh = mesh;

    if (body.id === 'earth') {
      const cGeo = new THREE.SphereGeometry(baseR * 1.018, 34, 24);
      const cMat = new THREE.MeshStandardMaterial({
        map: getPlanetTexture('earth-clouds'),
        transparent: true,
        opacity: 0.82,
        depthWrite: false
      });
      this.cloudMesh = new THREE.Mesh(cGeo, cMat);
      tiltGroup.add(this.cloudMesh);
    }

    if (body.hasAtmosphere) {
      const atmoColor = body.atmosphereColor || '#38bdf8';
      const isEarth = body.id === 'earth';
      const aGeo = new THREE.SphereGeometry(baseR * (isEarth ? 1.065 : 1.06), 30, 22);
      const aMat = createAtmosphereMaterial(
        atmoColor,
        body.id === 'sun' ? 0.96 : isEarth ? 0.96 : 0.62,
        body.id === 'sun' ? 2.2 : 2.9,
        false,
        isEarth ? detailSunDir : null
      );
      tiltGroup.add(new THREE.Mesh(aGeo, aMat));

      const outerGeo = new THREE.SphereGeometry(baseR * (body.id === 'sun' ? 1.24 : 1.18), 26, 20);
      const outerMat = createAtmosphereMaterial(
        body.id === 'sun' ? '#ea580c' : atmoColor,
        body.id === 'sun' ? 0.72 : isEarth ? 0.92 : 0.45,
        body.id === 'sun' ? 2.6 : 2.75,
        true,
        isEarth ? detailSunDir : null
      );
      tiltGroup.add(new THREE.Mesh(outerGeo, outerMat));
    }

    if (body.hasRings) {
      const ringMesh = createPlanetaryRingMesh(baseR * body.ringInnerRatio, baseR * body.ringOuterRatio, body.id, baseR);
      if (ringMesh.material?.uniforms) {
        ringMesh.material.uniforms.uSunDirection.value.copy(detailSunDir);
        ringMesh.material.uniforms.uPlanetCenter.value.set(0, 0, 0);
        ringMesh.material.uniforms.uPlanetRadius.value = baseR;
      }
      tiltGroup.add(ringMesh);
    }

    // Sun glow sprite
    if (body.id === 'sun') {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: getGlowTexture('#F59E0B', 'sun-glow'),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.75
        })
      );
      sprite.scale.set(7.2, 7.2, 1);
      tiltGroup.add(sprite);
    }

    this.group.add(tiltGroup);

    // Moon / satellite orbit ring in Moon mode
    if (mode === 'moon') {
      this.moonPivot = new THREE.Group();
      const moonCount = body.moonsCount === 0 ? 0 : Math.min(3, Math.max(1, body.primaryMoons.length));
      if (moonCount > 0) {
        const colors = ['#cbd5e1', '#facc15', '#93c5fd'];
        for (let i = 0; i < moonCount; i++) {
          const dist = baseR + 1.05 + i * 0.58;
          const mGeo = new THREE.SphereGeometry(i === 0 ? 0.28 : 0.19, 28, 22);
          const mMat = body.id === 'earth' && i === 0
            ? new THREE.MeshStandardMaterial({ map: getPlanetTexture('moon'), roughness: 0.9 })
            : new THREE.MeshStandardMaterial({ color: colors[i], roughness: 0.82 });
          const moon = new THREE.Mesh(mGeo, mMat);
          const ang = i * 2.1;
          moon.position.set(Math.cos(ang) * dist, (i - 0.5) * 0.24, Math.sin(ang) * dist);
          this.moonPivot.add(moon);

          // Delicate orbit guide
          const ringPts = [];
          for (let s = 0; s <= 90; s++) {
            const t = (s / 90) * Math.PI * 2;
            ringPts.push(new THREE.Vector3(Math.cos(t) * dist, (i - 0.5) * 0.24, Math.sin(t) * dist));
          }
          const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(ringPts),
            new THREE.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.35 })
          );
          this.group.add(line);
        }
        this.group.add(this.moonPivot);
      }
      this.camera.position.set(0, 2.8, body.hasRings ? 8.4 : 7.4);
    } else {
      this.camera.position.set(0, body.hasRings ? 1.85 : 0.8, body.hasRings ? 7.2 : 5.6);
    }
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  resize() {
    if (!this.initialized || !this.renderer) return;
    const w = this.container.clientWidth || 500;
    const h = this.container.clientHeight || 380;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  start() {
    this.init();
    if (this.isRunning) return;
    this.isRunning = true;
    this.resize();
    const animate = () => {
      if (!this.isRunning) return;
      this.rafId = requestAnimationFrame(animate);
      if (this.planetMesh) this.planetMesh.rotation.y += 0.0045;
      if (this.cloudMesh) this.cloudMesh.rotation.y += 0.0062;
      if (this.moonPivot) this.moonPivot.rotation.y += 0.012;
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  stop() {
    this.isRunning = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}

export { getPlanetCanvas, drawShadedPlanet2D };
