import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { CELESTIAL_BODIES } from './planetsData.js';
import {
  createFallbackTexture,
  createFallbackRingTexture,
  createSunMaterial,
  createEarthSurfaceMaterial,
  createAtmosphereHaloMaterial,
  createRingMaterial
} from './shaders.js';
import { SolarUI } from './ui.js';

const container = document.getElementById('scene-container');

/* ---------- Renderer ---------- */
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  logarithmicDepthBuffer: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

const maxAniso = renderer.capabilities.getMaxAnisotropy();

/* ---------- Scene, Camera & 360° OrbitControls ---------- */
const scene = new THREE.Scene();
scene.background = new THREE.Color('#020408');

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.08, 1600);
const DEFAULT_CAM_POS = new THREE.Vector3(0, 56, 128);
const TOP_DOWN_CAM_POS = new THREE.Vector3(0, 212, 0.05);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);
camera.position.copy(DEFAULT_CAM_POS);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enablePan = true;
controls.minDistance = 0.7;
controls.maxDistance = 400;
controls.minPolarAngle = 0;
controls.maxPolarAngle = Math.PI;

/* ---------- Post-Processing (Calibrated Solar Bloom) ---------- */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.45,
  0.6,
  0.82
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

/* ---------- Lighting ---------- */
scene.add(new THREE.AmbientLight('#8aa0c2', 0.16));
const sunLight = new THREE.PointLight('#fff6e8', 3.6, 0, 0.0);
sunLight.position.set(0, 0, 0);
scene.add(sunLight);

/* ---------- Texture Loaders with Procedural Fallback ---------- */
const loader = new THREE.TextureLoader();

function loadTex(url, fallbackId, isColor = true) {
  return new Promise((resolve) => {
    if (!url) return resolve(createFallbackTexture(fallbackId));
    loader.load(
      url,
      (tex) => {
        tex.anisotropy = maxAniso;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      () => resolve(createFallbackTexture(fallbackId))
    );
  });
}

function loadRingTex(url, variant) {
  return new Promise((resolve) => {
    if (!url) return resolve(createFallbackRingTexture(variant));
    loader.load(
      url,
      (tex) => {
        tex.anisotropy = maxAniso;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        resolve(tex);
      },
      undefined,
      () => resolve(createFallbackRingTexture(variant))
    );
  });
}

/* ---------- Starfield + Asteroid Belt ---------- */
function buildStarfield() {
  const count = 3000;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const temps = [
    new THREE.Color('#cad8ff'),
    new THREE.Color('#f4f6ff'),
    new THREE.Color('#fff9ee'),
    new THREE.Color('#ffe8c4'),
    new THREE.Color('#ffd199')
  ];
  for (let i = 0; i < count; i++) {
    const r = 440 + Math.random() * 460;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const c = temps[Math.floor(Math.random() * temps.length)];
    const mag = 0.28 + Math.pow(Math.random(), 2.2) * 0.72;
    col[i * 3] = c.r * mag;
    col[i * 3 + 1] = c.g * mag;
    col[i * 3 + 2] = c.b * mag;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  scene.add(new THREE.Points(geo, new THREE.PointsMaterial({
    size: 1.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    sizeAttenuation: true
  })));
}

function buildAsteroidBelt() {
  const count = 1600;
  const geo = new THREE.DodecahedronGeometry(0.062, 0);
  const mat = new THREE.MeshStandardMaterial({
    color: '#524e49',
    roughness: 0.97,
    metalness: 0.04
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const r = 40.2 + Math.random() * 3.4;
    const ang = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 1.1;
    dummy.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
    dummy.rotation.set(Math.random() * 3.14, Math.random() * 3.14, Math.random() * 3.14);
    const s = 0.45 + Math.random() * 0.85;
    dummy.scale.set(s, s * (0.55 + Math.random() * 0.55), s);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  scene.add(mesh);
  return mesh;
}

/* ---------- Scale Ratios (Visual vs True Size relative to Sun/Jupiter/Earth) ---------- */
const TRUE_SIZE_FACTORS = {
  sun: 1.55,
  mercury: 0.34,
  venus: 0.42,
  earth: 0.45,
  moon: 0.28,
  mars: 0.36,
  jupiter: 1.38,
  saturn: 1.24,
  uranus: 0.92,
  neptune: 0.90
};

/* ---------- State & Reusable Vectors (Zero Per-Frame GC) ---------- */
const SPEED_STEPS = [0.5, 1, 2.5];
let speedIdx = 1;

const entries = new Map();
const clickableMeshes = [];
const orbitLines = [];
let sunShaderMat = null;
let earthShaderMat = null;
let earthAtmoMat = null;
let asteroidBelt = null;
let ui = null;

let isPlaying = true;
let simSpeed = SPEED_STEPS[speedIdx];
let showLabels = true;
let isTopDown = false;
let isTrueSize = false;
let selectedId = null;
let isFlying = false;
let hasLastTracked = false;
let sunTime = 0;

// Auto-Tour State
let tourTimer = null;
let tourActive = false;
let tourIndex = 0;

// Smooth Camera View Offset (left viewport framing)
let currentViewOffsetX = 0;
let targetViewOffsetX = 0;

const _up = new THREE.Vector3(0, 1, 0);
const _tmpWorld = new THREE.Vector3();
const _tmpSunDir = new THREE.Vector3();
const _tmpProj = new THREE.Vector3();
const _tmpDelta = new THREE.Vector3();
const _tmpFromSun = new THREE.Vector3();
const _tmpSide = new THREE.Vector3();
const _followOffset = new THREE.Vector3();
const _flyCamGoal = new THREE.Vector3();
const _flyTargetGoal = new THREE.Vector3();
const _lastTrackedPos = new THREE.Vector3();
const _ringTmpVec = new THREE.Vector3();
const clock = new THREE.Clock();

controls.addEventListener('start', () => {
  isFlying = false;
  if (tourActive) stopAutoTour();
});

function applyViewOffset() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (Math.abs(currentViewOffsetX) > 0.25 && w > 900) {
    camera.setViewOffset(w, h, currentViewOffsetX, 0, w, h);
  } else {
    camera.clearViewOffset();
  }
}

/* ---------- Auto-Tour Helpers ---------- */
function stopAutoTour() {
  if (!tourActive && !tourTimer) return;
  tourActive = false;
  if (tourTimer) {
    clearInterval(tourTimer);
    tourTimer = null;
  }
  ui?.setTourState(false);
}

function startAutoTour() {
  stopAutoTour();
  tourActive = true;
  tourIndex = selectedId ? CELESTIAL_BODIES.findIndex((b) => b.id === selectedId) : 0;
  if (tourIndex < 0) tourIndex = 0;
  ui?.setTourState(true);
  focusBody(CELESTIAL_BODIES[tourIndex].id);

  tourTimer = setInterval(() => {
    if (!tourActive) return;
    tourIndex = (tourIndex + 1) % CELESTIAL_BODIES.length;
    focusBody(CELESTIAL_BODIES[tourIndex].id);
  }, 6000);
}

/* ---------- Build Complete Solar System ---------- */
async function init() {
  ui = new SolarUI(CELESTIAL_BODIES, {
    onSelect: (id) => focusBody(id),
    onReset: () => resetToSystem(),
    onCycle: (delta) => cycleBody(delta),
    onTogglePlay: () => (isPlaying = !isPlaying),
    onCycleSpeed: () => {
      speedIdx = (speedIdx + 1) % SPEED_STEPS.length;
      simSpeed = SPEED_STEPS[speedIdx];
      return simSpeed;
    },
    onToggleOrbits: (v) => orbitLines.forEach((o) => (o.line.visible = v)),
    onToggleLabels: (v) => (showLabels = v),
    onToggleViewMode: () => toggleViewMode(),
    onToggleScaleMode: () => toggleScaleMode(),
    onToggleTour: () => (tourActive ? stopAutoTour() : startAutoTour()),
    onStopTour: () => stopAutoTour()
  });

  ui.setLoadingStatus('Loading Milky Way starfield…');
  const mwTex = await loadTex('./assets/textures/2k_stars_milky_way.jpg', 'earth', true);
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(760, 40, 28),
    new THREE.MeshBasicMaterial({
      map: mwTex,
      side: THREE.BackSide,
      color: new THREE.Color('#475569'),
      depthWrite: false
    })
  ));
  buildStarfield();

  const startAngles = {
    mercury: 0.45,
    venus: 1.75,
    earth: 0.72,
    moon: 0.42,
    mars: 2.38,
    jupiter: 3.92,
    saturn: 5.25,
    uranus: 3.12,
    neptune: 0.12
  };

  for (const b of CELESTIAL_BODIES) {
    ui.setLoadingStatus(`Loading ${b.name}…`);
    const tex = await loadTex(b.texture, b.id, true);

    const parentGroup = b.parentId ? entries.get(b.parentId)?.bodyGroup : scene;
    const bodyGroup = new THREE.Group();
    const angle = startAngles[b.id] ?? 0;
    if (b.orbitRadius > 0) {
      bodyGroup.position.set(Math.cos(angle) * b.orbitRadius, 0, Math.sin(angle) * b.orbitRadius);
    }
    parentGroup.add(bodyGroup);

    if (b.orbitRadius > 0) {
      const segs = b.parentId ? 96 : 160;
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const t = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(t) * b.orbitRadius, 0, Math.sin(t) * b.orbitRadius));
      }
      const orbMat = new THREE.LineBasicMaterial({
        color: b.parentId ? '#94a3b8' : '#334155',
        transparent: true,
        opacity: b.parentId ? 0.44 : 0.42
      });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), orbMat);
      parentGroup.add(line);
      orbitLines.push({ line, id: b.id, baseColor: b.parentId ? '#94a3b8' : '#334155', baseOpacity: b.parentId ? 0.44 : 0.42 });
    }

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(b.axialTilt || 0);
    bodyGroup.add(tiltGroup);

    const sphereGeo = new THREE.SphereGeometry(b.radius, b.id === 'earth' || b.id === 'sun' ? 56 : 44, 34);
    let mesh;
    let cloudMesh = null;
    let ringMesh = null;

    if (b.id === 'sun') {
      sunShaderMat = createSunMaterial(tex);
      mesh = new THREE.Mesh(sphereGeo, sunShaderMat);
      tiltGroup.add(new THREE.Mesh(
        new THREE.SphereGeometry(b.radius * 1.24, 40, 28),
        createAtmosphereHaloMaterial('#ff6a14', 0.52, 2.8, false)
      ));
    } else if (b.id === 'earth') {
      const nightTex = await loadTex(b.nightMap, 'earth', true);
      const cloudTex = await loadTex(b.cloudsMap, 'earth', true);
      earthShaderMat = createEarthSurfaceMaterial(tex, nightTex);
      mesh = new THREE.Mesh(sphereGeo, earthShaderMat);

      cloudMesh = new THREE.Mesh(
        new THREE.SphereGeometry(b.radius * 1.016, 44, 32),
        new THREE.MeshStandardMaterial({
          map: cloudTex,
          alphaMap: cloudTex,
          transparent: true,
          opacity: 0.76,
          depthWrite: false,
          roughness: 0.95
        })
      );
      tiltGroup.add(cloudMesh);

      earthAtmoMat = createAtmosphereHaloMaterial('#408CFF', 0.96, 3.0, true);
      tiltGroup.add(new THREE.Mesh(new THREE.SphereGeometry(b.radius * 1.11, 40, 30), earthAtmoMat));

      const earthshine = new THREE.PointLight('#a5c9ff', 1.15, 9.5, 1.2);
      earthshine.position.set(0, 0.3, 0);
      bodyGroup.add(earthshine);
    } else if (b.id === 'moon') {
      mesh = new THREE.Mesh(
        sphereGeo,
        new THREE.MeshStandardMaterial({
          map: tex,
          bumpMap: tex,
          bumpScale: 0.055,
          roughness: 0.88,
          metalness: 0.02,
          emissive: new THREE.Color('#283344'),
          emissiveMap: tex,
          emissiveIntensity: 0.42
        })
      );
    } else if (b.id === 'venus') {
      mesh = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 }));
      const atmoTex = await loadTex(b.atmosphereMap, 'venus', true);
      cloudMesh = new THREE.Mesh(
        new THREE.SphereGeometry(b.radius * 1.028, 36, 26),
        new THREE.MeshStandardMaterial({ map: atmoTex, transparent: true, opacity: 0.86, roughness: 0.85, depthWrite: false })
      );
      tiltGroup.add(cloudMesh);
      tiltGroup.add(new THREE.Mesh(
        new THREE.SphereGeometry(b.radius * 1.11, 30, 22),
        createAtmosphereHaloMaterial(b.atmosphereColor, 0.45, 3.6, true)
      ));
    } else {
      const matOpts = {
        map: tex,
        roughness: b.id === 'mercury' || b.id === 'mars' ? 0.9 : 0.72,
        metalness: 0.03
      };
      if (b.id === 'mercury' || b.id === 'mars') {
        matOpts.bumpMap = tex;
        matOpts.bumpScale = 0.035;
      }
      mesh = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial(matOpts));
      if (b.atmosphereColor) {
        tiltGroup.add(new THREE.Mesh(
          new THREE.SphereGeometry(b.radius * 1.11, 30, 22),
          createAtmosphereHaloMaterial(b.atmosphereColor, b.id === 'neptune' || b.id === 'uranus' ? 0.56 : 0.34, 3.5, true)
        ));
      }
    }

    mesh.userData.bodyId = b.id;
    tiltGroup.add(mesh);
    clickableMeshes.push(mesh);

    if (b.hasRings) {
      const rTex = await loadRingTex(b.ringTexture, b.id === 'saturn' ? 'saturn' : 'uranus');
      const rGeo = new THREE.RingGeometry(b.radius * b.ringInner, b.radius * b.ringOuter, 112, 1);
      const pos = rGeo.attributes.position;
      const uv = rGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        _ringTmpVec.fromBufferAttribute(pos, i);
        uv.setXY(i, (_ringTmpVec.length() - b.radius * b.ringInner) / (b.radius * (b.ringOuter - b.ringInner)), 0.5);
      }
      ringMesh = new THREE.Mesh(rGeo, createRingMaterial(rTex, b.radius, b.id === 'saturn' ? 0.95 : 0.55));
      ringMesh.rotation.x = Math.PI / 2;
      tiltGroup.add(ringMesh);
    }

    if (b.radius < 1.1) {
      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(Math.max(b.radius * 2.0, 0.78), 12, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.userData.bodyId = b.id;
      bodyGroup.add(hit);
      clickableMeshes.push(hit);
    }

    entries.set(b.id, {
      body: b,
      bodyGroup,
      tiltGroup,
      mesh,
      cloudMesh,
      ringMesh,
      angle,
      currentScale: 1,
      targetScale: 1
    });
  }

  ui.setLoadingStatus('Generating Asteroid Belt…');
  asteroidBelt = buildAsteroidBelt();

  bindInteractions();
  ui.hideLoading();
  animate();
}

/* ---------- Focus, View Mode & Scale Mode ---------- */
function focusBody(id) {
  const entry = entries.get(id);
  if (!entry) return;

  selectedId = id;
  isTopDown = false;
  ui?.setViewLabel(false);

  entry.bodyGroup.getWorldPosition(_tmpWorld);

  const baseDist = entry.body.focusDist || Math.max(entry.body.radius * 3.8, 3.2);
  const marginMult = id === 'sun' ? 1.22 : id === 'saturn' ? 1.24 : 1.18;
  const dist = baseDist * marginMult * entry.targetScale;

  if (_tmpWorld.lengthSq() > 0.1) {
    _tmpFromSun.copy(_tmpWorld).negate().normalize();
  } else {
    _tmpFromSun.set(0.4, 0.25, 0.9).normalize();
  }
  _tmpSide.crossVectors(_tmpFromSun, _up).normalize();
  _followOffset.copy(_tmpFromSun).multiplyScalar(0.55).addScaledVector(_tmpSide, 0.76);
  _followOffset.y += 0.22;
  _followOffset.normalize().multiplyScalar(dist);

  _flyTargetGoal.copy(_tmpWorld);
  _flyCamGoal.copy(_tmpWorld).add(_followOffset);
  _lastTrackedPos.copy(_tmpWorld);
  hasLastTracked = true;
  isFlying = true;

  for (const o of orbitLines) {
    o.line.material.color.set(o.id === id ? entry.body.color : o.baseColor);
    o.line.material.opacity = o.id === id ? 0.85 : 0.26;
  }

  ui.showBodyPanel(entry.body);
  targetViewOffsetX = window.innerWidth > 900 ? ui.getPanelWidth() * 0.5 : 0;
}

function resetToSystem() {
  selectedId = null;
  hasLastTracked = false;
  isTopDown = false;
  ui?.setViewLabel(false);
  targetViewOffsetX = 0;
  _flyTargetGoal.copy(DEFAULT_TARGET);
  _flyCamGoal.copy(DEFAULT_CAM_POS);
  isFlying = true;

  for (const o of orbitLines) {
    o.line.material.color.set(o.baseColor);
    o.line.material.opacity = o.baseOpacity;
  }
  ui.hideBodyPanel();
}

function toggleViewMode() {
  isTopDown = !isTopDown;
  selectedId = null;
  hasLastTracked = false;
  targetViewOffsetX = 0;
  ui?.hideBodyPanel();
  ui?.setViewLabel(isTopDown);
  _flyTargetGoal.copy(DEFAULT_TARGET);
  _flyCamGoal.copy(isTopDown ? TOP_DOWN_CAM_POS : DEFAULT_CAM_POS);
  isFlying = true;
  for (const o of orbitLines) {
    o.line.material.color.set(o.baseColor);
    o.line.material.opacity = o.baseOpacity;
  }
}

function toggleScaleMode() {
  isTrueSize = !isTrueSize;
  ui?.setScaleLabel(isTrueSize);
  for (const [id, entry] of entries.entries()) {
    entry.targetScale = isTrueSize ? (TRUE_SIZE_FACTORS[id] || 1) : 1;
  }
  if (selectedId) focusBody(selectedId);
}

function cycleBody(delta) {
  const ids = CELESTIAL_BODIES.map((b) => b.id);
  const idx = selectedId ? ids.indexOf(selectedId) : -1;
  focusBody(ids[(idx + delta + ids.length) % ids.length]);
}

/* ---------- Raycasting & Resize ---------- */
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const downPos = new THREE.Vector2();

function bindInteractions() {
  renderer.domElement.addEventListener('pointerdown', (e) => downPos.set(e.clientX, e.clientY));
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
    if (tourActive) stopAutoTour();
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    if (hits.length) focusBody(hits[0].object.userData.bodyId);
  });

  let hoverTick = 0;
  renderer.domElement.addEventListener('pointermove', (e) => {
    const now = performance.now();
    if (now - hoverTick < 75) return;
    hoverTick = now;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    renderer.domElement.style.cursor = hits.length ? 'pointer' : 'grab';
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    targetViewOffsetX = (selectedId && w > 900) ? ui.getPanelWidth() * 0.5 : 0;
    applyViewOffset();
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.resolution.set(w, h);
  });
}

/* ---------- Projected Labels (Auto-hidden during Focus Mode) ---------- */
function updateLabels() {
  if (!showLabels) return;
  if (selectedId) {
    for (const el of ui.labelEls.values()) {
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
    }
    return;
  }
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (const [id, entry] of entries.entries()) {
    const el = ui.labelEls.get(id);
    if (!el) continue;

    entry.bodyGroup.getWorldPosition(_tmpProj);
    const camDist = camera.position.distanceTo(_tmpProj);
    _tmpProj.y += entry.body.radius * entry.currentScale + (id === 'sun' ? 1.8 : id === 'moon' ? 0.42 : 0.72);
    _tmpProj.project(camera);

    const behind = _tmpProj.z > 1 || _tmpProj.z < -1;
    const farMoon = id === 'moon' && camDist > 42;
    if (behind || farMoon) {
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      continue;
    }

    const sx = (_tmpProj.x * 0.5 + 0.5) * w;
    const sy = (-_tmpProj.y * 0.5 + 0.5) * h;
    if (sx < 18 || sx > w - 18 || sy < 18 || sy > h - 110) {
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
    } else {
      el.style.opacity = '0.84';
      el.style.pointerEvents = 'auto';
      el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -140%)`;
    }
  }
}

/* ---------- Main 60 FPS Render Loop ---------- */
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const mult = isPlaying ? simSpeed : 0;

  if (sunShaderMat) {
    sunTime = (sunTime + dt * (isPlaying ? Math.max(0.45, simSpeed) : 0.2)) % 628.3185;
    sunShaderMat.uniforms.uTime.value = sunTime;
  }

  for (const entry of entries.values()) {
    const b = entry.body;

    // Smooth scale interpolation between Visual & True Size modes
    if (Math.abs(entry.targetScale - entry.currentScale) > 0.002) {
      entry.currentScale += (entry.targetScale - entry.currentScale) * 0.08;
      entry.tiltGroup.scale.setScalar(entry.currentScale);
    }

    if (b.orbitRadius > 0 && mult > 0) {
      entry.angle = (entry.angle + b.orbitSpeed * dt * 0.42 * mult) % 628.3185;
      entry.bodyGroup.position.set(
        Math.cos(entry.angle) * b.orbitRadius,
        0,
        Math.sin(entry.angle) * b.orbitRadius
      );
    }

    entry.mesh.rotation.y += b.rotationSpeed * (isPlaying ? 0.65 : 0.12);
    if (entry.cloudMesh) {
      entry.cloudMesh.rotation.y += b.rotationSpeed * (b.id === 'venus' ? -1.4 : 1.32) * (isPlaying ? 0.72 : 0.14);
    }

    if (b.id === 'earth' && earthShaderMat) {
      entry.bodyGroup.getWorldPosition(_tmpWorld);
      _tmpSunDir.copy(_tmpWorld).negate().normalize();
      earthShaderMat.uniforms.uSunDir.value.copy(_tmpSunDir);
      if (earthAtmoMat) earthAtmoMat.uniforms.uSunDir.value.copy(_tmpSunDir);
    }
    if (entry.ringMesh?.material?.uniforms) {
      entry.bodyGroup.getWorldPosition(_tmpWorld);
      _tmpSunDir.copy(_tmpWorld).negate().normalize();
      entry.ringMesh.material.uniforms.uPlanetCenter.value.copy(_tmpWorld);
      entry.ringMesh.material.uniforms.uSunDir.value.copy(_tmpSunDir);
      entry.ringMesh.material.uniforms.uPlanetRadius.value = b.radius * entry.currentScale;
    }
  }

  if (asteroidBelt && isPlaying) {
    asteroidBelt.rotation.y = (asteroidBelt.rotation.y + dt * 0.01 * simSpeed) % 628.3185;
  }

  if (Math.abs(targetViewOffsetX - currentViewOffsetX) > 0.25) {
    currentViewOffsetX += (targetViewOffsetX - currentViewOffsetX) * 0.12;
    applyViewOffset();
  } else if (currentViewOffsetX !== targetViewOffsetX) {
    currentViewOffsetX = targetViewOffsetX;
    applyViewOffset();
  }

  if (selectedId) {
    const entry = entries.get(selectedId);
    if (entry) {
      entry.bodyGroup.getWorldPosition(_tmpWorld);
      if (isFlying) {
        _tmpDelta.copy(_tmpWorld).sub(_lastTrackedPos);
        _flyTargetGoal.add(_tmpDelta);
        _flyCamGoal.add(_tmpDelta);
        _lastTrackedPos.copy(_tmpWorld);

        controls.target.lerp(_flyTargetGoal, 0.09);
        camera.position.lerp(_flyCamGoal, 0.08);
        if (camera.position.distanceTo(_flyCamGoal) < 0.06 && controls.target.distanceTo(_flyTargetGoal) < 0.06) {
          camera.position.copy(_flyCamGoal);
          controls.target.copy(_flyTargetGoal);
          isFlying = false;
        }
      } else if (hasLastTracked) {
        _tmpDelta.copy(_tmpWorld).sub(_lastTrackedPos);
        camera.position.add(_tmpDelta);
        controls.target.add(_tmpDelta);
        _lastTrackedPos.copy(_tmpWorld);
      }
    }
  } else if (isFlying) {
    controls.target.lerp(_flyTargetGoal, 0.09);
    camera.position.lerp(_flyCamGoal, 0.08);
    if (camera.position.distanceTo(_flyCamGoal) < 0.25) isFlying = false;
  }

  controls.update();
  composer.render();
  updateLabels();
}

init();
