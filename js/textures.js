/* ==========================================================================
   SOLAR SYSTEM EXPLORER — Photorealistic Procedural Textures & GLSL Shaders
   - Equirectangular Milky Way & Nebula skybox dome (zero external URLs)
   - Earth Day/Night shader: specular ocean mask, land-locked golden city
     lights, smooth twilight terminator & warm sunset horizon rim
   - Sun-aware Rayleigh atmospheric scattering shader (blue limb -> sunset amber)
   - Analytical ray-sphere Saturn ring shadow shader (zero shadow-map aliasing)
   - Fast cached 512x256 procedural canvases for silky-smooth FPS
   ========================================================================== */

import * as THREE from 'three';

function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(ix, iy, periodX, seed) {
  const x = ((ix % periodX) + periodX) % periodX;
  let n = Math.imul(x, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function smoothstep(t) { return t * t * (3 - 2 * t); }

function valueNoiseTileable(u, v, freqX, freqY, seed) {
  const x = u * freqX;
  const y = v * freqY;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);
  const v00 = hash2(ix, iy, freqX, seed);
  const v10 = hash2(ix + 1, iy, freqX, seed);
  const v01 = hash2(ix, iy + 1, freqX, seed);
  const v11 = hash2(ix + 1, iy + 1, freqX, seed);
  const a = v00 + (v10 - v00) * fx;
  const b = v01 + (v11 - v01) * fx;
  return a + (b - a) * fy;
}

function fbmTileable(u, v, baseX, baseY, octaves, seed) {
  let sum = 0, amp = 0.5, norm = 0, fx = baseX, fy = baseY;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoiseTileable(u, v, fx, fy, seed + i * 31) * amp;
    norm += amp;
    amp *= 0.5;
    fx *= 2;
    fy *= 2;
  }
  return sum / norm;
}

function clamp(v, lo = 0, hi = 255) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function lerpColor(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t))
  ];
}

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

const canvasCache = new Map();
const textureCache = new Map();

function buildTextureFromCanvas(canvas, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 2;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawCraters(ctx, width, height, count, seed, baseTone = [120, 120, 120], darkBias = 0.45) {
  const rng = createRng(seed);
  for (let i = 0; i < count; i++) {
    const cx = rng() * width;
    const cy = (0.08 + rng() * 0.84) * height;
    const r = Math.pow(rng(), 2.3) * (height * 0.085) + 1.5;
    const rimGrad = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 1.25);
    rimGrad.addColorStop(0, `rgba(${baseTone[0]}, ${baseTone[1]}, ${baseTone[2]}, 0)`);
    rimGrad.addColorStop(0.65, `rgba(255, 248, 240, ${0.14 + rng() * 0.14})`);
    rimGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
    ctx.fill();

    const floorGrad = ctx.createRadialGradient(cx - r * 0.12, cy - r * 0.12, 0, cx, cy, r * 0.92);
    floorGrad.addColorStop(0, `rgba(28, 24, 24, ${darkBias * (0.4 + rng() * 0.5)})`);
    floorGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = floorGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ---------- RICH PROCEDURAL MILKY WAY SKYBOX (NEVER FLAT BLACK) ---------- */

function generateMilkyWayCanvas(w = 1024, h = 512) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      // Tilted galactic plane curve
      const planeCenter = 0.5 + Math.sin(u * Math.PI * 2 + 0.6) * 0.18;
      const dist = Math.abs(v - planeCenter);
      const band = Math.exp(-(dist * dist) / 0.022);
      const wideHaze = Math.exp(-(dist * dist) / 0.095);

      const n1 = fbmTileable(u, v, 6, 3, 3, 1201);
      const n2 = fbmTileable(u + n1 * 0.08, v, 14, 7, 3, 1217);
      const dustRift = valueNoiseTileable(u, v, 10, 5, 1231);

      // Galactic core bulge near u ~ 0.65
      const du = Math.min(Math.abs(u - 0.65), 1 - Math.abs(u - 0.65));
      const coreGlow = Math.exp(-((du * du) / 0.032 + (dist * dist) / 0.024));

      // Deep space indigo/sapphire base
      let r = 3 + wideHaze * 10 + n1 * 6;
      let g = 7 + wideHaze * 16 + n1 * 10;
      let b = 20 + wideHaze * 38 + n1 * 18;

      // Milky Way dust clouds (subtle blue-cyan + faint violet + warm core)
      const riftMask = Math.max(0.28, Math.min(1, dustRift * 1.45 - 0.15));
      r += band * n2 * 44 * riftMask + coreGlow * 76;
      g += band * n2 * 56 * riftMask + coreGlow * 54;
      b += band * n2 * 96 * riftMask + coreGlow * 42;

      // Subtle rose/magenta nebula wisps inside the plane
      const nebWisp = Math.max(0, n1 - 0.56) * wideHaze;
      r += nebWisp * 78;
      g += nebWisp * 24;
      b += nebWisp * 82;

      const i = (y * w + x) * 4;
      data[i] = clamp(r);
      data[i + 1] = clamp(g);
      data[i + 2] = clamp(b);
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Sprinkle varied-temperature crisp stars (clustered gently toward the Milky Way plane)
  const rng = createRng(2026);
  const starPalette = ['#ffffff', '#dbeafe', '#bae6fd', '#fef3c7', '#fde68a', '#e0e7ff'];
  for (let i = 0; i < 1600; i++) {
    const sx = rng() * w;
    let sy = rng() * h;
    if (rng() > 0.45) {
      const planeCenter = 0.5 + Math.sin((sx / w) * Math.PI * 2 + 0.6) * 0.18;
      sy = (planeCenter + (rng() + rng() - 1) * 0.16) * h;
      if (sy < 0 || sy >= h) sy = rng() * h;
    }
    const radius = rng() > 0.96 ? 1.65 : rng() > 0.85 ? 1.1 : 0.65;
    ctx.globalAlpha = 0.35 + rng() * 0.65;
    ctx.fillStyle = starPalette[Math.floor(rng() * starPalette.length)];
    ctx.beginPath();
    ctx.arc(sx, sy, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return canvas;
}

export function getMilkyWayCanvas() {
  if (canvasCache.has('milkyway')) return canvasCache.get('milkyway');
  const c = generateMilkyWayCanvas();
  canvasCache.set('milkyway', c);
  return c;
}

export function getMilkyWayTexture() {
  if (textureCache.has('milkyway')) return textureCache.get('milkyway');
  const tex = buildTextureFromCanvas(getMilkyWayCanvas(), true);
  textureCache.set('milkyway', tex);
  return tex;
}

export function createMilkyWayDomeMesh(radius = 360) {
  const geo = new THREE.SphereGeometry(radius, 36, 24);
  const mat = new THREE.MeshBasicMaterial({
    map: getMilkyWayTexture(),
    side: THREE.BackSide,
    depthWrite: false,
    fog: false
  });
  return new THREE.Mesh(geo, mat);
}

/* ---------- OPTIMIZED PROCEDURAL PLANET GENERATORS ---------- */

function generateSunCanvas(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const warp = fbmTileable(u, v, 6, 3, 3, 101);
      const plasma = fbmTileable(u + warp * 0.08, v + warp * 0.06, 12, 6, 3, 202);
      const spotNoise = fbmTileable(u, v, 8, 4, 2, 404);
      const spotMask = spotNoise < 0.28 && v > 0.2 && v < 0.8 ? (0.28 - spotNoise) * 3.6 : 0;
      const t = Math.max(0, Math.min(1, plasma - spotMask * 0.8));
      let col;
      if (t < 0.34) col = lerpColor([142, 28, 4], [228, 86, 10], t / 0.34);
      else if (t < 0.68) col = lerpColor([228, 86, 10], [252, 178, 34], (t - 0.34) / 0.34);
      else col = lerpColor([252, 178, 34], [255, 248, 206], (t - 0.68) / 0.32);
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function generateMercuryCanvas(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const val = fbmTileable(u, v, 8, 4, 3, 11) * 0.72 + valueNoiseTileable(u, v, 24, 12, 29) * 0.28;
      const col = lerpColor([72, 70, 76], [190, 182, 174], val);
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  drawCraters(ctx, w, h, 90, 777, [196, 190, 184], 0.45);
  return canvas;
}

function generateVenusCanvas(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    const latBand = Math.sin(v * Math.PI * 5) * 0.08;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const swirl = fbmTileable(u + latBand, v, 5, 6, 3, 55);
      const bands = fbmTileable(u + swirl * 0.14, v * 1.4, 8, 8, 3, 88);
      const t = Math.max(0, Math.min(1, bands * 0.86 + 0.14 - Math.abs(v - 0.5) * 0.16));
      const col = t < 0.46
        ? lerpColor([176, 116, 46], [224, 176, 94], t / 0.46)
        : lerpColor([224, 176, 94], [252, 228, 166], (t - 0.46) / 0.54);
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

/**
 * Generates Earth Day albedo + Ocean Roughness + Ocean Specular Mask
 * + Land-Locked Golden Night-Side City Lights map all in a single pass!
 */
function generateEarthMaps(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;

  const rCanvas = makeCanvas(w, h);
  const rCtx = rCanvas.getContext('2d');
  const rImg = rCtx.createImageData(w, h);
  const rData = rImg.data;

  const sCanvas = makeCanvas(w, h);
  const sCtx = sCanvas.getContext('2d');
  const sImg = sCtx.createImageData(w, h);
  const sData = sImg.data;

  const nCanvas = makeCanvas(w, h);
  const nCtx = nCanvas.getContext('2d');
  const nImg = nCtx.createImageData(w, h);
  const nData = nImg.data;

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = Math.abs(v - 0.5) * 2;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const warp = fbmTileable(u, v, 4, 2, 2, 19);
      const cont = fbmTileable(u + warp * 0.09, v + warp * 0.05, 5, 3, 4, 42);
      const detail = valueNoiseTileable(u, v, 18, 9, 93);
      const elev = cont * 0.82 + detail * 0.18 - lat * 0.08;

      let col, rough = 215, spec = 0, city = 0;
      if (lat > 0.82 + (detail - 0.5) * 0.14) {
        col = lerpColor([222, 236, 248], [252, 254, 255], detail);
        rough = 190;
        spec = 15;
      } else if (elev < 0.48) {
        const depth = Math.max(0, Math.min(1, elev / 0.48));
        col = depth < 0.78
          ? lerpColor([6, 26, 78], [16, 86, 174], depth / 0.78)
          : lerpColor([16, 86, 174], [34, 162, 206], (depth - 0.78) / 0.22);
        rough = 68;
        spec = 245; // Pure reflective ocean mask!
      } else {
        const landH = (elev - 0.48) / 0.52;
        const moisture = valueNoiseTileable(u + 0.3, v + 0.2, 6, 4, 137);
        if (landH > 0.58) col = lerpColor([118, 108, 96], [234, 240, 244], (landH - 0.58) / 0.42);
        else if (lat > 0.16 && lat < 0.42 && moisture < 0.48) col = lerpColor([194, 164, 108], [222, 194, 134], detail);
        else col = lerpColor([26, 102, 52], [82, 148, 70], Math.min(1, landH * 1.6 + moisture * 0.4));
        rough = 228;
        spec = 0;

        // Golden night-side city light clusters on habitable coastal/lowland areas only!
        if (lat < 0.68 && landH < 0.42) {
          const popCluster = fbmTileable(u, v, 16, 8, 2, 709);
          const spark = valueNoiseTileable(u, v, 64, 32, 733);
          const coastalBonus = elev < 0.56 ? 0.14 : 0;
          if (popCluster + coastalBonus > 0.62 && spark > 0.64) {
            city = Math.min(1, (popCluster + coastalBonus - 0.58) * (spark - 0.55) * 9.5);
          }
        }
      }

      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
      rData[i] = rData[i + 1] = rData[i + 2] = rough; rData[i + 3] = 255;
      sData[i] = sData[i + 1] = sData[i + 2] = spec; sData[i + 3] = 255;
      // Warm incandescent sodium/amber city lights
      nData[i] = Math.round(city * 255);
      nData[i + 1] = Math.round(city * 198);
      nData[i + 2] = Math.round(city * 112);
      nData[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  sCtx.putImageData(sImg, 0, 0);
  nCtx.putImageData(nImg, 0, 0);

  canvasCache.set('earth', canvas);
  canvasCache.set('earth-roughness', rCanvas);
  canvasCache.set('earth-specular', sCanvas);
  canvasCache.set('earth-night', nCanvas);
  return canvas;
}

function generateEarthCloudsCanvas(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const warp = valueNoiseTileable(u, v, 5, 3, 601);
      const n = fbmTileable(u + warp * 0.12, v, 8, 4, 3, 612);
      const alpha = n > 0.49 ? Math.min(1, (n - 0.49) * 3.1) * 210 : 0;
      const i = (y * w + x) * 4;
      data[i] = 248; data[i + 1] = 252; data[i + 2] = 255; data[i + 3] = Math.round(alpha);
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function generateMarsCanvas(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = Math.abs(v - 0.5) * 2;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const n = fbmTileable(u, v, 6, 3, 3, 314);
      const darkBasalt = valueNoiseTileable(u + 0.18, v, 4, 2, 271);
      let col;
      if (lat > 0.87 + (n - 0.5) * 0.1) {
        col = lerpColor([230, 226, 220], [252, 250, 248], n);
      } else {
        const rust = Math.max(0, Math.min(1, n * 0.78 + (darkBasalt > 0.55 ? -0.18 : 0.12)));
        col = rust < 0.42
          ? lerpColor([96, 44, 26], [174, 80, 42], rust / 0.42)
          : lerpColor([174, 80, 42], [230, 130, 74], (rust - 0.42) / 0.58);
      }
      const canyonDistY = Math.abs(v - 0.53);
      if (u > 0.34 && u < 0.6 && canyonDistY < 0.025) {
        col = lerpColor(col, [68, 28, 18], (1 - canyonDistY / 0.025) * 0.62);
      }
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  drawCraters(ctx, w, h, 55, 909, [218, 136, 90], 0.35);
  return canvas;
}

function generateJupiterCanvas(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  const palette = [
    [138, 118, 96], [228, 202, 166], [198, 126, 74], [244, 228, 202],
    [168, 98, 58], [218, 182, 142], [126, 88, 68], [236, 212, 176], [156, 110, 78]
  ];
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const turb = fbmTileable(u, v, 8, 12, 3, 512) * 0.068;
      const bandCoord = (v + turb) * (palette.length - 1);
      const idx = Math.max(0, Math.min(palette.length - 2, Math.floor(bandCoord)));
      let col = lerpColor(palette[idx], palette[idx + 1], smoothstep(bandCoord - idx));
      col = lerpColor(col, [106, 98, 92], Math.pow(Math.abs(v - 0.5) * 2, 2.2) * 0.45);
      const dx = (u - 0.58) / 0.072;
      const dy = (v - 0.64) / 0.046;
      const spotR = dx * dx + dy * dy;
      if (spotR < 1.2) {
        const s = Math.max(0, 1 - spotR / 1.2);
        const swirlSpot = Math.sin(spotR * 9 + Math.atan2(dy, dx) * 2) * 0.5 + 0.5;
        col = lerpColor(col, lerpColor([172, 54, 34], [238, 120, 68], swirlSpot), Math.pow(s, 0.72) * 0.92);
      }
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function generateSaturnCanvas(w = 512, h = 256) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  const palette = [
    [176, 158, 124], [228, 208, 162], [200, 176, 128],
    [246, 230, 188], [216, 190, 140], [238, 216, 170], [188, 166, 122]
  ];
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const turb = valueNoiseTileable(u, v, 6, 10, 641) * 0.025;
      const bandCoord = (v + turb) * (palette.length - 1);
      const idx = Math.max(0, Math.min(palette.length - 2, Math.floor(bandCoord)));
      let col = lerpColor(palette[idx], palette[idx + 1], smoothstep(bandCoord - idx));
      col = lerpColor(col, [128, 122, 108], Math.pow(Math.abs(v - 0.5) * 2, 2.5) * 0.42);
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function generateUranusCanvas(w = 256, h = 128) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const n = valueNoiseTileable(u, v, 4, 6, 712) * 0.06;
      const t = Math.max(0, Math.min(1, 0.44 + Math.sin(v * Math.PI * 5) * 0.04 + n + Math.pow(Math.abs(v - 0.5) * 2, 2.2) * 0.25));
      const col = lerpColor([72, 188, 206], [198, 248, 252], t);
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function generateNeptuneCanvas(w = 384, h = 192) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const warp = fbmTileable(u, v, 6, 8, 2, 811) * 0.04;
      const band = Math.sin((v + warp) * Math.PI * 10) * 0.5 + 0.5;
      let col = lerpColor([20, 56, 168], [66, 134, 248], band * 0.72 + warp * 2);
      const streak = fbmTileable(u * 2.2, v, 10, 14, 2, 822);
      if (streak > 0.7) col = lerpColor(col, [196, 232, 255], (streak - 0.7) * 2.8);
      const dx = (u - 0.38) / 0.07;
      const dy = (v - 0.58) / 0.055;
      const r2 = dx * dx + dy * dy;
      if (r2 < 1.0) col = lerpColor(col, [10, 22, 84], (1 - r2) * 0.75);
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function generateMoonCanvas(w = 256, h = 128) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const col = lerpColor([96, 98, 104], [202, 206, 212], fbmTileable(u, v, 7, 4, 3, 991));
      const i = (y * w + x) * 4;
      data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  drawCraters(ctx, w, h, 45, 992, [212, 214, 218], 0.45);
  return canvas;
}

function generateRingCanvas(variant = 'saturn') {
  const w = 512, h = 16;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rng = createRng(variant === 'saturn' ? 4040 : 5050);
  for (let x = 0; x < w; x++) {
    const t = x / w;
    let alpha = 0, r = 220, g = 200, b = 158;
    if (variant === 'saturn') {
      const fine = 0.8 + Math.sin(t * 190) * 0.12 + rng() * 0.1;
      if (t < 0.12) { alpha = (t / 0.12) * 0.22; [r, g, b] = [148, 134, 112]; }
      else if (t < 0.56) { alpha = (0.76 + Math.sin(t * 48) * 0.14) * fine; [r, g, b] = lerpColor([202, 178, 136], [248, 232, 192], Math.sin(t * 30) * 0.5 + 0.5); }
      else if (t < 0.64) { alpha = 0.04; }
      else if (t < 0.92) {
        if (t > 0.83 && t < 0.85) alpha = 0.08;
        else { alpha = (0.56 + Math.cos(t * 60) * 0.14) * fine; [r, g, b] = lerpColor([188, 172, 140], [230, 214, 180], Math.cos(t * 36) * 0.5 + 0.5); }
      } else { alpha = Math.max(0, (1 - t) / 0.08) * 0.25; }
    } else {
      alpha = (Math.sin(t * 40) > 0.2 ? 0.28 : 0.05) * (1 - Math.abs(t - 0.5) * 1.4);
      [r, g, b] = [150, 232, 248];
    }
    ctx.fillStyle = `rgba(${r},${g},${b},${clamp(alpha, 0, 1)})`;
    ctx.fillRect(x, 0, 1, h);
  }
  return canvas;
}

function generateGlowSpriteCanvas(colorHex = '#38BDF8', isSun = false) {
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const g = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx);
  if (isSun) {
    g.addColorStop(0, 'rgba(255, 250, 224, 0.98)');
    g.addColorStop(0.18, 'rgba(255, 214, 112, 0.82)');
    g.addColorStop(0.42, 'rgba(245, 130, 22, 0.42)');
    g.addColorStop(0.7, 'rgba(234, 88, 12, 0.14)');
    g.addColorStop(1, 'rgba(234, 88, 12, 0)');
  } else {
    const c = new THREE.Color(colorHex);
    const rr = Math.round(c.r * 255);
    const gg = Math.round(c.g * 255);
    const bb = Math.round(c.b * 255);
    g.addColorStop(0, `rgba(${rr},${gg},${bb}, 0.55)`);
    g.addColorStop(0.42, `rgba(${rr},${gg},${bb}, 0.24)`);
    g.addColorStop(0.72, `rgba(${rr},${gg},${bb}, 0.08)`);
    g.addColorStop(1, `rgba(${rr},${gg},${bb}, 0)`);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

/* ---------- PUBLIC API ---------- */

export function getPlanetCanvas(id) {
  if (canvasCache.has(id)) return canvasCache.get(id);
  let canvas;
  switch (id) {
    case 'sun': canvas = generateSunCanvas(); break;
    case 'mercury': canvas = generateMercuryCanvas(); break;
    case 'venus': canvas = generateVenusCanvas(); break;
    case 'earth':
    case 'earth-roughness':
    case 'earth-specular':
    case 'earth-night':
      generateEarthMaps();
      return canvasCache.get(id);
    case 'earth-clouds': canvas = generateEarthCloudsCanvas(); break;
    case 'mars': canvas = generateMarsCanvas(); break;
    case 'jupiter': canvas = generateJupiterCanvas(); break;
    case 'saturn': canvas = generateSaturnCanvas(); break;
    case 'uranus': canvas = generateUranusCanvas(); break;
    case 'neptune': canvas = generateNeptuneCanvas(); break;
    case 'moon': canvas = generateMoonCanvas(); break;
    case 'saturn-ring': canvas = generateRingCanvas('saturn'); break;
    case 'uranus-ring': canvas = generateRingCanvas('uranus'); break;
    default: canvas = generateMercuryCanvas();
  }
  canvasCache.set(id, canvas);
  return canvas;
}

export function getPlanetTexture(id) {
  if (textureCache.has(id)) return textureCache.get(id);
  const canvas = getPlanetCanvas(id);
  const isColor = id !== 'earth-roughness' && id !== 'earth-specular';
  const tex = buildTextureFromCanvas(canvas, isColor);
  textureCache.set(id, tex);
  return tex;
}

export function getGlowTexture(colorHex = '#F59E0B', key = 'sun-glow') {
  if (textureCache.has(key)) return textureCache.get(key);
  const canvas = generateGlowSpriteCanvas(colorHex, key === 'sun-glow');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Custom GLSL Earth Shader: Day/Night Terminator Blend, Ocean Specular Glint,
 * Warm Golden Sunset Band along the Terminator, & Land-Locked Night City Lights!
 */
export function createRealisticEarthMaterial(sunDirection = new THREE.Vector3(-1, 0.35, 0.7).normalize()) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uDayMap: { value: getPlanetTexture('earth') },
      uNightMap: { value: getPlanetTexture('earth-night') },
      uSpecularMap: { value: getPlanetTexture('earth-specular') },
      uSunDirection: { value: sunDirection.clone().normalize() }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform sampler2D uDayMap;
      uniform sampler2D uNightMap;
      uniform sampler2D uSpecularMap;
      uniform vec3 uSunDirection;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(uSunDirection);
        vec3 V = normalize(cameraPosition - vWorldPos);

        float sunDot = dot(N, L);
        float dayMix = smoothstep(-0.18, 0.24, sunDot);
        float lit = clamp(sunDot * 1.15 + 0.08, 0.0, 1.0);

        vec3 dayCol = texture2D(uDayMap, vUv).rgb * lit;
        vec3 nightLights = texture2D(uNightMap, vUv).rgb * 1.65 * (1.0 - dayMix);
        vec3 ambientNight = texture2D(uDayMap, vUv).rgb * vec3(0.06, 0.09, 0.16);

        // Warm golden-amber-orange orbital sunset band along the twilight terminator
        float terminator = exp(-pow(sunDot * 4.6, 2.0));
        vec3 sunsetTint = vec3(1.0, 0.44, 0.14) * terminator * 0.28;

        // Ocean specular sun glint (strictly masked to oceans!)
        float oceanMask = texture2D(uSpecularMap, vUv).r;
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 34.0) * oceanMask * max(sunDot, 0.0);
        vec3 specColor = vec3(1.0, 0.94, 0.8) * spec * 0.95;

        // Subtle blue grazing rim on sunlit oceans/atmosphere
        float rim = pow(1.0 - max(dot(N, V), 0.0), 3.4);
        vec3 rimGlow = vec3(0.24, 0.62, 1.0) * rim * (0.15 + 0.45 * dayMix);

        vec3 finalCol = mix(ambientNight + nightLights, dayCol, dayMix) + sunsetTint + specColor + rimGlow;
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `
  });
}

/**
 * Custom Rayleigh/Fresnel Atmospheric Scattering Rim Shader
 * Optional sunset tint: shifts warm amber-orange near the terminator edge!
 */
export function createAtmosphereMaterial(colorHex = '#38BDF8', intensity = 0.95, power = 3.0, outerHalo = false, sunDirection = null) {
  const hasSun = Boolean(sunDirection);
  return new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(colorHex) },
      sunsetColor: { value: new THREE.Color('#ff7a29') },
      intensity: { value: intensity },
      power: { value: power },
      uSunDirection: { value: (sunDirection || new THREE.Vector3(1, 0.2, 0.5)).clone().normalize() },
      uUseSunset: { value: hasSun ? 1.0 : 0.0 }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vWorldNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: outerHalo
      ? `
        uniform vec3 glowColor;
        uniform vec3 sunsetColor;
        uniform float intensity;
        uniform float power;
        uniform vec3 uSunDirection;
        uniform float uUseSunset;
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float rim = pow(clamp(0.68 - dot(vNormal, viewDir), 0.0, 1.0), power);
          float sunDot = dot(normalize(vWorldNormal), normalize(uSunDirection));
          float sunsetBand = exp(-pow((sunDot + 0.06) * 4.0, 2.0)) * uUseSunset;
          vec3 col = mix(glowColor, sunsetColor, sunsetBand * 0.72);
          float dayFade = uUseSunset > 0.5 ? (0.3 + 0.7 * smoothstep(-0.35, 0.35, sunDot)) : 1.0;
          gl_FragColor = vec4(col, rim * intensity * dayFade);
        }
      `
      : `
        uniform vec3 glowColor;
        uniform vec3 sunsetColor;
        uniform float intensity;
        uniform float power;
        uniform vec3 uSunDirection;
        uniform float uUseSunset;
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = pow(1.0 - max(0.0, dot(vNormal, viewDir)), power);
          float sunDot = dot(normalize(vWorldNormal), normalize(uSunDirection));
          float sunsetBand = exp(-pow((sunDot + 0.04) * 4.2, 2.0)) * uUseSunset;
          vec3 col = mix(glowColor, sunsetColor, sunsetBand * 0.65);
          gl_FragColor = vec4(col, fresnel * intensity);
        }
      `,
    side: outerHalo ? THREE.BackSide : THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false
  });
}

/**
 * Radial UV-mapped Planetary Ring Mesh with Analytical Curved Planet Shadow Shader!
 */
export function createPlanetaryRingMesh(innerRadius, outerRadius, variant = 'saturn', planetRadius = 1) {
  const geo = new THREE.RingGeometry(innerRadius, outerRadius, 72, 1);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v3 = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    uv.setXY(i, (v3.length() - innerRadius) / (outerRadius - innerRadius), 0.5);
  }
  const tex = getPlanetTexture(variant === 'saturn' ? 'saturn-ring' : 'uranus-ring');
  tex.wrapS = THREE.ClampToEdgeWrapping;

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uRingMap: { value: tex },
      uOpacity: { value: variant === 'saturn' ? 0.96 : 0.65 },
      uSunDirection: { value: new THREE.Vector3(-1, 0.25, 0.6).normalize() },
      uPlanetCenter: { value: new THREE.Vector3(0, 0, 0) },
      uPlanetRadius: { value: planetRadius }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform sampler2D uRingMap;
      uniform float uOpacity;
      uniform vec3 uSunDirection;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec4 ringCol = texture2D(uRingMap, vUv);
        if (ringCol.a < 0.02) discard;

        // Analytical ray-sphere shadow cast by planet onto its own rings
        vec3 L = vWorldPos - uPlanetCenter;
        vec3 sunDir = normalize(uSunDirection);
        float t = dot(-L, sunDir);
        float shadow = 1.0;
        if (t > 0.0) {
          vec3 closest = L + sunDir * t;
          float d = length(closest);
          shadow = smoothstep(uPlanetRadius * 0.94, uPlanetRadius * 1.06, d);
          shadow = mix(0.16, 1.0, shadow);
        }

        gl_FragColor = vec4(ringCol.rgb * shadow, ringCol.a * uOpacity);
      }
    `,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}

export function drawShadedPlanet2D(ctx, cx, cy, r, planetId, opts = {}) {
  const {
    rotationOffset = 0,
    lightAngle = -0.65,
    atmosphereColor = null,
    showRings = true,
    tiltDeg = 0,
    isSun = planetId === 'sun'
  } = opts;

  const texCanvas = getPlanetCanvas(planetId);
  ctx.save();
  ctx.translate(cx, cy);

  if (isSun) {
    const glow = ctx.createRadialGradient(0, 0, r * 0.72, 0, 0, r * 1.75);
    glow.addColorStop(0, 'rgba(255, 232, 148, 0.92)');
    glow.addColorStop(0.42, 'rgba(245, 138, 18, 0.44)');
    glow.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.75, 0, Math.PI * 2);
    ctx.fill();
  } else if (atmosphereColor) {
    const glow = ctx.createRadialGradient(0, 0, r * 0.82, 0, 0, r * 1.42);
    glow.addColorStop(0, `${atmosphereColor}88`);
    glow.addColorStop(0.5, `${atmosphereColor}28`);
    glow.addColorStop(1, `${atmosphereColor}00`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.42, 0, Math.PI * 2);
    ctx.fill();
  }

  const hasRing = showRings && (planetId === 'saturn' || planetId === 'uranus');
  if (hasRing) {
    ctx.save();
    ctx.rotate((tiltDeg || (planetId === 'saturn' ? -18 : 72)) * Math.PI / 180);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * (planetId === 'saturn' ? 2.15 : 1.72), r * (planetId === 'saturn' ? 0.56 : 0.34), 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = planetId === 'saturn' ? 'rgba(224, 202, 154, 0.65)' : 'rgba(130, 225, 240, 0.35)';
    ctx.lineWidth = r * (planetId === 'saturn' ? 0.32 : 0.08);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  const shift = ((rotationOffset % 1) + 1) % 1;
  const drawW = r * 4;
  const drawH = r * 2;
  const startX = -r - shift * drawW;
  ctx.drawImage(texCanvas, startX, -r, drawW, drawH);
  ctx.drawImage(texCanvas, startX + drawW, -r, drawW, drawH);
  if (startX > -r) ctx.drawImage(texCanvas, startX - drawW, -r, drawW, drawH);

  if (planetId === 'earth') {
    const cloudCanvas = getPlanetCanvas('earth-clouds');
    const cShift = ((rotationOffset * 1.28) % 1 + 1) % 1;
    const csx = -r - cShift * drawW;
    ctx.globalAlpha = 0.72;
    ctx.drawImage(cloudCanvas, csx, -r, drawW, drawH);
    ctx.drawImage(cloudCanvas, csx + drawW, -r, drawW, drawH);
    ctx.globalAlpha = 1;
  }

  if (!isSun) {
    const lx = Math.cos(lightAngle) * r * 0.55;
    const ly = Math.sin(lightAngle) * r * 0.55;
    const shade = ctx.createRadialGradient(lx, ly, r * 0.15, -lx * 0.35, -ly * 0.35, r * 1.38);
    shade.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    shade.addColorStop(0.5, 'rgba(0, 0, 0, 0.05)');
    shade.addColorStop(0.82, 'rgba(2, 6, 18, 0.72)');
    shade.addColorStop(1, 'rgba(2, 6, 18, 0.94)');
    ctx.fillStyle = shade;
    ctx.fillRect(-r, -r, r * 2, r * 2);

    const rim = ctx.createRadialGradient(lx * 1.12, ly * 1.12, r * 0.62, 0, 0, r * 1.05);
    rim.addColorStop(0, 'rgba(255,255,255,0)');
    rim.addColorStop(0.88, 'rgba(255,255,255,0)');
    rim.addColorStop(1, atmosphereColor ? `${atmosphereColor}b0` : 'rgba(245,158,11,0.32)');
    ctx.fillStyle = rim;
    ctx.fillRect(-r, -r, r * 2, r * 2);
  }
  ctx.restore();

  if (hasRing) {
    ctx.save();
    ctx.rotate((tiltDeg || (planetId === 'saturn' ? -18 : 72)) * Math.PI / 180);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * (planetId === 'saturn' ? 2.15 : 1.72), r * (planetId === 'saturn' ? 0.56 : 0.34), 0, 0, Math.PI);
    ctx.strokeStyle = planetId === 'saturn' ? 'rgba(244, 224, 178, 0.88)' : 'rgba(150, 232, 246, 0.48)';
    ctx.lineWidth = r * (planetId === 'saturn' ? 0.32 : 0.08);
    ctx.stroke();
    if (planetId === 'saturn') {
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 2.18, r * 0.57, 0, 0, Math.PI);
      ctx.strokeStyle = 'rgba(6, 10, 22, 0.65)';
      ctx.lineWidth = Math.max(1.4, r * 0.055);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}
