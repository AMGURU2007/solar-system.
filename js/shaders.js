import * as THREE from 'three';

/* ---------- Procedural Fallbacks (ONLY used if a local texture fails) ---------- */
export function createFallbackTexture(id) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const palettes = {
    sun: ['#b45309', '#f59e0b', '#fef3c7'],
    mercury: ['#52525b', '#71717a', '#a1a1aa'],
    venus: ['#92400e', '#d97706', '#fde68a'],
    earth: ['#0c4a6e', '#1d4ed8', '#15803d'],
    moon: ['#475569', '#64748b', '#cbd5e1'],
    mars: ['#7c2d12', '#c2410c', '#ea580c'],
    jupiter: ['#78350f', '#d97706', '#fed7aa'],
    saturn: ['#a16207', '#eab308', '#fef08a'],
    uranus: ['#0891b2', '#22d3ee', '#a5f3fc'],
    neptune: ['#1e3a8a', '#2563eb', '#60a5fa']
  };
  const pal = palettes[id] || ['#334155', '#64748b', '#94a3b8'];
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, pal[0]);
  g.addColorStop(0.5, pal[1]);
  g.addColorStop(1, pal[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFallbackRingTexture(variant = 'saturn') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 16;
  const ctx = c.getContext('2d');
  for (let x = 0; x < 512; x++) {
    const t = x / 512;
    let a = 0;
    if (variant === 'saturn') {
      if (t > 0.08 && t < 0.56) a = 0.72 + Math.sin(t * 70) * 0.12;
      else if (t >= 0.56 && t < 0.64) a = 0.05;
      else if (t >= 0.64 && t < 0.94) a = 0.48 + Math.cos(t * 80) * 0.1;
      ctx.fillStyle = `rgba(222,204,166,${Math.max(0, Math.min(1, a))})`;
    } else {
      a = Math.sin(t * 36) > 0.35 ? 0.25 : 0.04;
      ctx.fillStyle = `rgba(175,232,245,${a})`;
    }
    ctx.fillRect(x, 0, 1, 16);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------- Sun Animated Solar Granulation Shader ---------- */
export function createSunMaterial(sunTexture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: sunTexture },
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        // Multi-scale animated granulation & convection plasma drift
        vec2 uvA = vUv + vec2(uTime * 0.006, sin(uTime * 0.015 + vUv.y * 10.0) * 0.003);
        vec2 uvB = vUv - vec2(uTime * 0.004, uTime * 0.003);
        vec3 sA = texture2D(uMap, uvA).rgb;
        vec3 sB = texture2D(uMap, uvB).rgb;

        float n1 = noise(vUv * 16.0 + vec2(uTime * 0.11, -uTime * 0.08));
        float n2 = noise(vUv * 38.0 - vec2(uTime * 0.16, uTime * 0.10));
        float gran = mix(n1, n2, 0.45);

        vec3 rawTex = mix(sA, sB, 0.35 + gran * 0.30);
        // Extract luminance contrast for crisp boiling convection cells & darker sunspots
        float lum = dot(rawTex, vec3(0.299, 0.587, 0.114));
        float contrast = smoothstep(0.18, 0.88, lum * 0.85 + gran * 0.25);

        // Dark sunspots inside lower-luminance regions
        float spotMask = smoothstep(0.18, 0.38, lum);

        // Realistic NASA SDO palette: deep fiery red-orange -> amber -> bright gold (NO flat white clip)
        vec3 deepEdge = vec3(0.58, 0.12, 0.01);
        vec3 fieryOrange = vec3(0.95, 0.34, 0.04);
        vec3 warmAmber = vec3(1.00, 0.62, 0.10);
        vec3 brightGold = vec3(1.00, 0.86, 0.38);

        vec3 plasma = mix(deepEdge, fieryOrange, smoothstep(0.0, 0.40, contrast));
        plasma = mix(plasma, warmAmber, smoothstep(0.32, 0.72, contrast));
        plasma = mix(plasma, brightGold, smoothstep(0.68, 1.0, contrast));
        plasma *= mix(0.32, 1.0, spotMask);

        // Realistic solar limb darkening (bright interior -> deep orange-red rim)
        float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
        float limb = pow(ndotv, 0.58);
        vec3 col = mix(deepEdge * 0.95, plasma * 1.08, limb);

        // Clamp strictly below flat-white blowout while preserving hot granulation bloom peaks
        col = clamp(col, vec3(0.0), vec3(1.12, 0.92, 0.52));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

/* ---------- Hero Multi-Layer Earth Shader (Pure Blue Rayleigh Rim, Zero Pink/Magenta) ---------- */
export function createEarthSurfaceMaterial(dayTex, nightTex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uDayMap: { value: dayTex },
      uNightMap: { value: nightTex },
      uSunDir: { value: new THREE.Vector3(-1, 0, 0) }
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
      uniform vec3 uSunDir;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);

        float sunDot = dot(N, L);
        float dayMix = smoothstep(-0.16, 0.22, sunDot);
        float diffuse = clamp(sunDot * 1.15 + 0.05, 0.0, 1.0);

        vec3 daySample = texture2D(uDayMap, vUv).rgb;
        vec3 nightSample = texture2D(uNightMap, vUv).rgb;

        // Detect oceans cleanly from Blue Marble albedo
        float oceanMask = smoothstep(0.03, 0.14, daySample.b - max(daySample.r, daySample.g) * 0.85);

        vec3 dayLit = daySample * diffuse;
        vec3 nightLit = daySample * 0.045 + nightSample * vec3(1.12, 0.90, 0.62) * 1.45 * (1.0 - dayMix);

        // Specular sunlight glint strictly on oceans
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 40.0) * oceanMask * max(sunDot, 0.0);
        vec3 specCol = vec3(1.0, 0.97, 0.90) * spec * 0.78;

        // Clean physically accurate deep-blue Rayleigh Fresnel rim (no pink/magenta)
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
        vec3 rim = vec3(0.25, 0.55, 1.0) * fresnel * (0.12 + 0.45 * dayMix);

        gl_FragColor = vec4(mix(nightLit, dayLit, dayMix) + specCol + rim, 1.0);
      }
    `
  });
}

/* ---------- Clean Rayleigh Fresnel Atmosphere Halo (BackSide, depthWrite: false) ---------- */
export function createAtmosphereHaloMaterial(colorHex = '#408CFF', intensity = 0.82, power = 3.2, useSun = false) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uPower: { value: power },
      uSunDir: { value: new THREE.Vector3(-1, 0, 0) },
      uUseSun: { value: useSun ? 1.0 : 0.0 }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vWorldNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      uniform vec3 uSunDir;
      uniform float uUseSun;
      varying vec3 vNormal;
      varying vec3 vWorldNormal;
      varying vec3 vViewDir;

      void main() {
        float ndotv = dot(normalize(vNormal), normalize(vViewDir));
        // Smooth exponential Fresnel falloff (zero hard ring banding)
        float edge = clamp(1.0 - abs(ndotv), 0.0, 1.0);
        float softFalloff = exp(-pow(1.0 - clamp(-ndotv, 0.0, 1.0), 1.55) * 4.2) * pow(edge, 1.25);
        float rim = mix(pow(clamp(0.64 - ndotv, 0.0, 1.0), uPower), softFalloff, 0.35);
        float sunDot = dot(normalize(vWorldNormal), normalize(uSunDir));
        float dayFade = uUseSun > 0.5 ? (0.20 + 0.80 * smoothstep(-0.32, 0.32, sunDot)) : 1.0;
        gl_FragColor = vec4(uColor, clamp(rim * uIntensity * dayFade, 0.0, 0.92));
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    depthTest: true
  });
}

/* ---------- Analytical Ray-Sphere Ring Shadow Shader ---------- */
export function createRingMaterial(ringTexture, planetRadius, opacity = 0.94) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uRingMap: { value: ringTexture },
      uSunDir: { value: new THREE.Vector3(-1, 0, 0) },
      uPlanetCenter: { value: new THREE.Vector3(0, 0, 0) },
      uPlanetRadius: { value: planetRadius },
      uOpacity: { value: opacity }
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
      uniform vec3 uSunDir;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec4 tex = texture2D(uRingMap, vUv);
        if (tex.a < 0.02) discard;

        vec3 L = vWorldPos - uPlanetCenter;
        vec3 S = normalize(uSunDir);
        float t = dot(-L, S);
        float shadow = 1.0;
        if (t > 0.0) {
          float dist = length(L + S * t);
          shadow = mix(0.14, 1.0, smoothstep(uPlanetRadius * 0.95, uPlanetRadius * 1.05, dist));
        }

        gl_FragColor = vec4(tex.rgb * shadow, tex.a * uOpacity);
      }
    `,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false
  });
}
