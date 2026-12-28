// NASA / ISRO / ESA Verified Celestial Dataset (Zero omissions: Sun + 8 Planets + Moon)
export const CELESTIAL_BODIES = [
  {
    id: 'sun',
    name: 'Sun',
    classification: 'G-Type Main-Sequence Star',
    tagline: 'Nuclear Fusion Heart of the Solar System',
    color: '#F59E0B',
    radius: 7.2,
    orbitRadius: 0,
    orbitSpeed: 0,
    rotationSpeed: 0.0022,
    axialTilt: 7.25,
    focusDist: 22,
    texture: './assets/textures/2k_sun.jpg',
    thumb: './assets/textures/2k_sun.jpg',
    overview:
      'Containing 99.86% of the entire Solar System’s mass, the Sun is a blazing sphere of magnetized plasma powered by proton-proton nuclear fusion inside its 15-million-degree core. Radiating light and solar wind across billions of kilometers, it drives planetary climates, auroras, and orbital dynamics.',
    specs: [
      ['Diameter', '1,392,700 km (109× Earth)'],
      ['Mass', '1.989 × 10³⁰ kg'],
      ['Surface Gravity', '274.0 m/s²'],
      ['Photosphere Temp', '5,505 °C (Core: 15M °C)'],
      ['Rotation Period', '25.4 days (equator)'],
      ['Galactic Year', '~230 million Earth years'],
      ['Escape Velocity', '617.7 km/s'],
      ['Distance to Earth', '149.6M km (1.00 AU)']
    ],
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 73.5 },
      { gas: 'Helium (He)', pct: 24.9 },
      { gas: 'Oxygen, Carbon & Neon', pct: 1.6 }
    ],
    missions: ['ISRO Aditya-L1', 'NASA Parker Solar Probe', 'ESA/NASA Solar Orbiter', 'SOHO']
  },
  {
    id: 'mercury',
    name: 'Mercury',
    classification: 'Terrestrial Planet',
    tagline: 'Swift Cratered World',
    color: '#A8A29E',
    radius: 0.65,
    orbitRadius: 13.5,
    orbitSpeed: 0.42,
    rotationSpeed: 0.002,
    axialTilt: 0.03,
    focusDist: 2.6,
    texture: './assets/textures/2k_mercury.jpg',
    thumb: './assets/textures/2k_mercury.jpg',
    overview:
      'The smallest and innermost planet races around the Sun faster than any other world at 47.4 km/s. With almost no atmosphere to trap heat, Mercury swings wildly between 430 °C in daylight and −180 °C on its shadowed side, hiding permanent water ice inside polar craters.',
    specs: [
      ['Diameter', '4,879 km'],
      ['Mass', '3.301 × 10²³ kg (0.055 M⊕)'],
      ['Surface Gravity', '3.70 m/s²'],
      ['Surface Temp', '−180 °C to 430 °C'],
      ['Day Length (Sidereal)', '58.6 Earth days'],
      ['Year Length', '88 Earth days'],
      ['Moons', '0'],
      ['Distance from Sun', '57.9M km (0.39 AU)']
    ],
    atmosphere: [
      { gas: 'Oxygen (Exosphere)', pct: 42 },
      { gas: 'Sodium', pct: 29 },
      { gas: 'Hydrogen & Helium', pct: 29 }
    ],
    missions: ['ESA/JAXA BepiColombo', 'NASA MESSENGER', 'Mariner 10']
  },
  {
    id: 'venus',
    name: 'Venus',
    classification: 'Terrestrial Planet',
    tagline: 'Earth’s Superheated Twin',
    color: '#EAB308',
    radius: 1.12,
    orbitRadius: 19.5,
    orbitSpeed: 0.31,
    rotationSpeed: -0.001,
    axialTilt: 177.36,
    focusDist: 4.1,
    texture: './assets/textures/2k_venus_surface.jpg',
    atmosphereMap: './assets/textures/2k_venus_atmosphere.jpg',
    atmosphereColor: '#E8C47C',
    thumb: './assets/textures/2k_venus_atmosphere.jpg',
    overview:
      'Nearly identical to Earth in size, Venus suffers from an extreme runaway greenhouse effect beneath dense golden clouds of sulfuric acid. Surface pressure is 92 times Earth’s and temperatures reach 464 °C—hot enough to melt lead—while it rotates backwards (retrograde).',
    specs: [
      ['Diameter', '12,104 km'],
      ['Mass', '4.867 × 10²⁴ kg (0.815 M⊕)'],
      ['Surface Gravity', '8.87 m/s²'],
      ['Mean Surface Temp', '464 °C'],
      ['Day Length', '243 days (Retrograde)'],
      ['Year Length', '224.7 Earth days'],
      ['Moons', '0'],
      ['Distance from Sun', '108.2M km (0.72 AU)']
    ],
    atmosphere: [
      { gas: 'Carbon Dioxide (CO₂)', pct: 96.5 },
      { gas: 'Nitrogen (N₂)', pct: 3.4 },
      { gas: 'Sulfur Dioxide & Trace', pct: 0.1 }
    ],
    missions: ['ISRO Shukrayaan-1 (Planned)', 'JAXA Akatsuki', 'NASA Magellan', 'Venera 13']
  },
  {
    id: 'earth',
    name: 'Earth',
    classification: 'Terrestrial Planet',
    tagline: 'The Blue Marble · Ocean World',
    color: '#38BDF8',
    radius: 1.25,
    orbitRadius: 27.0,
    orbitSpeed: 0.24,
    rotationSpeed: 0.011,
    axialTilt: 23.44,
    focusDist: 5.4,
    moonLinkId: 'moon',
    moonLinkLabel: 'Inspect Moon →',
    texture: './assets/textures/2k_earth_daymap.jpg',
    nightMap: './assets/textures/2k_earth_nightmap.jpg',
    cloudsMap: './assets/textures/2k_earth_clouds.jpg',
    atmosphereColor: '#408CFF',
    overview:
      'Earth is the only known world with liquid surface oceans, breathable oxygen-rich air, and thriving life. A shifting crust, active weather, and magnetic shield keep temperatures stable across continents and seas.',
    specs: [
      ['Diameter', '12,742 km'],
      ['Gravity', '9.81 m/s²'],
      ['Temperature', '15 °C avg'],
      ['Day / Year', '23h 56m / 365.25 d'],
      ['Distance', '149.6M km (1 AU)'],
      ['Moons', '1 (Luna)']
    ],
    atmosphere: [
      { gas: 'Nitrogen (N₂)', pct: 78.1 },
      { gas: 'Oxygen (O₂)', pct: 20.9 },
      { gas: 'Argon & CO₂', pct: 1.0 }
    ],
    missions: ['ISS', 'ISRO Gaganyaan', 'NASA DSCOVR', 'ESA Copernicus']
  },
  {
    id: 'moon',
    name: 'Moon',
    classification: 'Natural Satellite of Earth',
    tagline: 'Luna · Tidal Companion',
    color: '#CBD5E1',
    radius: 0.46,
    orbitRadius: 3.55,
    orbitSpeed: 0.92,
    rotationSpeed: 0.008,
    axialTilt: 6.68,
    parentId: 'earth',
    focusDist: 1.95,
    moonLinkId: 'earth',
    moonLinkLabel: '← Inspect Earth',
    texture: './assets/textures/2k_moon.jpg',
    overview:
      'Earth’s Moon drives our ocean tides and stabilizes the axial tilt that gives us seasons. Heavily cratered highlands and dark volcanic plains preserve billions of years of impact history, with water ice detected in shadowed south-pole craters.',
    specs: [
      ['Diameter', '3,474 km'],
      ['Gravity', '1.62 m/s²'],
      ['Temperature', '−173 to 127 °C'],
      ['Day / Orbit', '27.3 d (Locked)'],
      ['Distance', '384,400 km'],
      ['Parent World', 'Earth']
    ],
    atmosphere: [
      { gas: 'Ultra-thin Exosphere (He/Ar/Ne)', pct: 100 }
    ],
    missions: ['ISRO Chandrayaan-3 (South Pole)', 'ISRO Chandrayaan-2', 'NASA Apollo 11', 'Artemis Program']
  },
  {
    id: 'mars',
    name: 'Mars',
    classification: 'Terrestrial Planet',
    tagline: 'The Red Planet',
    color: '#EA580C',
    radius: 0.88,
    orbitRadius: 34.5,
    orbitSpeed: 0.19,
    rotationSpeed: 0.0105,
    axialTilt: 25.19,
    focusDist: 3.1,
    texture: './assets/textures/2k_mars.jpg',
    atmosphereColor: '#D97B48',
    thumb: './assets/textures/2k_mars.jpg',
    overview:
      'Painted crimson by iron-oxide dust, Mars hosts the Solar System’s tallest volcano (Olympus Mons, 21.9 km) and grandest canyon system (Valles Marineris). Dried river deltas and mineral veins confirm liquid water once flowed freely across its ancient crust.',
    specs: [
      ['Diameter', '6,779 km'],
      ['Mass', '6.417 × 10²³ kg (0.107 M⊕)'],
      ['Surface Gravity', '3.72 m/s²'],
      ['Mean Surface Temp', '−65 °C (−140 to 20 °C)'],
      ['Day Length (1 Sol)', '24h 37m'],
      ['Year Length', '687 Earth days'],
      ['Moons', '2 (Phobos, Deimos)'],
      ['Distance from Sun', '227.9M km (1.52 AU)']
    ],
    atmosphere: [
      { gas: 'Carbon Dioxide (CO₂)', pct: 95.3 },
      { gas: 'Nitrogen (N₂)', pct: 2.7 },
      { gas: 'Argon & Oxygen', pct: 2.0 }
    ],
    missions: ['ISRO Mangalyaan (MOM)', 'NASA Perseverance & Ingenuity', 'NASA Curiosity', 'ESA Mars Express']
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    classification: 'Gas Giant',
    tagline: 'King of the Planets',
    color: '#D97706',
    radius: 3.35,
    orbitRadius: 49.0,
    orbitSpeed: 0.11,
    rotationSpeed: 0.025,
    axialTilt: 3.13,
    focusDist: 10.6,
    texture: './assets/textures/2k_jupiter.jpg',
    atmosphereColor: '#E5B883',
    thumb: './assets/textures/2k_jupiter.jpg',
    overview:
      'More than twice as massive as all other planets combined, Jupiter whips around on its axis in under 10 hours. Its ammonia cloud belts host centuries-old anticyclones including the Great Red Spot—a tempest wider than Earth—surrounded by 95 known moons including oceanic Europa.',
    specs: [
      ['Diameter', '139,820 km (11.2× Earth)'],
      ['Mass', '1.898 × 10²⁷ kg (317.8 M⊕)'],
      ['Surface Gravity', '24.79 m/s²'],
      ['Cloud-Top Temp', '−110 °C'],
      ['Day Length', '9h 55m (Fastest)'],
      ['Year Length', '11.86 Earth years'],
      ['Moons', '95 (Io, Europa, Ganymede)'],
      ['Distance from Sun', '778.5M km (5.20 AU)']
    ],
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 89.8 },
      { gas: 'Helium (He)', pct: 10.2 }
    ],
    missions: ['NASA Juno', 'ESA JUICE', 'NASA Europa Clipper', 'Galileo & Voyager']
  },
  {
    id: 'saturn',
    name: 'Saturn',
    classification: 'Gas Giant',
    tagline: 'The Ringed Jewel',
    color: '#E5C07B',
    radius: 2.8,
    orbitRadius: 66.0,
    orbitSpeed: 0.082,
    rotationSpeed: 0.022,
    axialTilt: 26.73,
    hasRings: true,
    ringInner: 1.24,
    ringOuter: 2.38,
    ringTexture: './assets/textures/2k_saturn_ring_alpha.png',
    focusDist: 12.2,
    texture: './assets/textures/2k_saturn.jpg',
    atmosphereColor: '#EBD39D',
    thumb: './assets/textures/2k_saturn.jpg',
    overview:
      'Adorned with crystalline water-ice rings spanning 282,000 km yet averaging only 10–30 meters thick, Saturn has the lowest mean density of any planet (0.69 g/cm³—less than water). Its 146 moons include haze-shrouded Titan and plume-erupting Enceladus.',
    specs: [
      ['Diameter', '116,460 km (9.45× Earth)'],
      ['Mass', '5.683 × 10²⁶ kg (95.16 M⊕)'],
      ['Surface Gravity', '10.44 m/s²'],
      ['Cloud-Top Temp', '−140 °C'],
      ['Day Length', '10h 42m'],
      ['Year Length', '29.45 Earth years'],
      ['Moons', '146 (Titan, Enceladus)'],
      ['Distance from Sun', '1.43B km (9.58 AU)']
    ],
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 96.3 },
      { gas: 'Helium (He)', pct: 3.3 },
      { gas: 'Methane & Ammonia', pct: 0.4 }
    ],
    missions: ['NASA/ESA Cassini-Huygens', 'NASA Dragonfly (Titan)', 'Voyager 1 & 2']
  },
  {
    id: 'uranus',
    name: 'Uranus',
    classification: 'Ice Giant',
    tagline: 'The Sideways Ice Giant',
    color: '#67E8F9',
    radius: 1.85,
    orbitRadius: 82.0,
    orbitSpeed: 0.056,
    rotationSpeed: -0.015,
    axialTilt: 97.77,
    hasRings: true,
    ringInner: 1.48,
    ringOuter: 1.88,
    focusDist: 7.4,
    texture: './assets/textures/2k_uranus.jpg',
    atmosphereColor: '#8BE4F2',
    thumb: './assets/textures/2k_uranus.jpg',
    overview:
      'Tilted at an astonishing 97.77°, Uranus effectively rolls around the Sun on its side—giving each pole 42 continuous years of sunlight followed by 42 years of darkness. Methane gas absorbs red sunlight, giving the planet its serene pale cyan hue and icy record low of −224 °C.',
    specs: [
      ['Diameter', '50,724 km (4.01× Earth)'],
      ['Mass', '8.681 × 10²⁵ kg (14.54 M⊕)'],
      ['Surface Gravity', '8.69 m/s²'],
      ['Min Atmosphere Temp', '−224 °C (Avg: −195 °C)'],
      ['Day Length', '17h 14m (Retrograde)'],
      ['Year Length', '84 Earth years'],
      ['Moons', '28 (Titania, Miranda)'],
      ['Distance from Sun', '2.87B km (19.2 AU)']
    ],
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 82.5 },
      { gas: 'Helium (He)', pct: 15.2 },
      { gas: 'Methane (CH₄)', pct: 2.3 }
    ],
    missions: ['NASA Voyager 2 (1986 Flyby)']
  },
  {
    id: 'neptune',
    name: 'Neptune',
    classification: 'Ice Giant',
    tagline: 'The Supersonic Wind World',
    color: '#3B82F6',
    radius: 1.8,
    orbitRadius: 96.0,
    orbitSpeed: 0.042,
    rotationSpeed: 0.016,
    axialTilt: 28.32,
    focusDist: 7.0,
    texture: './assets/textures/2k_neptune.jpg',
    atmosphereColor: '#4F8CFF',
    thumb: './assets/textures/2k_neptune.jpg',
    overview:
      'Discovered through pure mathematics in 1846 before being seen through a telescope, Neptune orbits 30 times farther from the Sun than Earth. Internal heat drives the Solar System’s fastest supersonic winds—over 2,100 km/h—whipping bright methane cirrus clouds above cobalt depths.',
    specs: [
      ['Diameter', '49,244 km (3.88× Earth)'],
      ['Mass', '1.024 × 10²⁶ kg (17.15 M⊕)'],
      ['Surface Gravity', '11.15 m/s²'],
      ['Cloud-Top Temp', '−200 °C'],
      ['Day Length', '16h 07m'],
      ['Year Length', '164.8 Earth years'],
      ['Moons', '16 (Triton)'],
      ['Distance from Sun', '4.50B km (30.1 AU)']
    ],
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 80.0 },
      { gas: 'Helium (He)', pct: 19.0 },
      { gas: 'Methane (CH₄)', pct: 1.0 }
    ],
    missions: ['NASA Voyager 2 (1989 Flyby)']
  }
];
