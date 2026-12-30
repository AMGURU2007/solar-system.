/* Auto-built classic script bundle from modular ES6 files in js/.
 * Runs cleanly on file:// (Chrome/Edge double-click), Live Server,
 * GitHub Pages, Netlify, and Vercel — zero external libraries.
 */
(function () {
"use strict";

// --- js/planets.js ---
/**
 * Solar System Explorer — Single Source of Truth Dataset
 * Sources: NASA Planetary Fact Sheet, ISRO, ESA (public educational data).
 * Every screen (System View, Mobile Journey, Detail Panel, Compare, Quiz,
 * Tour, Gravity Lab, Mission Timeline) is driven directly from this module.
 */
const BASE_EARTH_ORBIT_SECONDS = 16;
const CELESTIAL_BODIES = [
  {
    id: 'sun',
    order: 0,
    isPlanet: false,
    name: 'Sun',
    type: 'G-Type Main-Sequence Star',
    category: 'star',
    tagline: 'Nuclear Fusion Heart of the Solar System',
    colour: '#f59e0b',
    glowColour: 'rgba(245, 158, 11, 0.55)',
    texture: './assets/textures/planets/sun.jpg',
    fallbackGradient: 'radial-gradient(circle at 38% 35%, #fff6c2 0%, #f59e0b 48%, #c2410c 85%, #7c2d12 100%)',
    diameterKm: 1392700,
    massKg: 1.989e30,
    massLabel: '1.989 × 10³⁰ kg',
    earthMassRatio: 332946,
    distanceKm: 0,
    distanceAU: 0,
    orbitalPeriodDays: 0,
    orbitalPeriodLabel: '230M yr (galactic)',
    orbitalVelocityKms: 0,
    dayLengthHours: 609.12,
    dayLengthLabel: '25.4 days (equator)',
    rotationDirection: 'prograde',
    axialTiltDeg: 7.25,
    moonsCount: 0,
    notableMoons: [],
    gravity: 274.0,
    meanTempC: 5505,
    tempRangeLabel: '5,505 °C surface · 15M °C core',
    densityGcm3: 1.408,
    escapeVelocityKms: 617.7,
    discovery: 'Ancient (Prehistoric)',
    visualSizePx: 76,
    atmosphere: [
      { gas: 'Hydrogen (H)', pct: 73.5 },
      { gas: 'Helium (He)', pct: 24.9 },
      { gas: 'Oxygen, Carbon & Neon', pct: 1.6 }
    ],
    overview:
      'Containing 99.86% of the entire Solar System’s mass, the Sun is a magnetized plasma sphere powered by nuclear fusion in its 15-million-degree core. Its light, heat, and solar wind govern every orbit and climate around it.',
    narration:
      'Our journey begins at the Sun—a boiling star 109 times wider than Earth. Every second, it fuses 600 million tons of hydrogen into helium, lighting all eight planets across billions of kilometers.',
    facts: [
      'Around 1.3 million Earths could fit inside the Sun’s volume.',
      'Sunlight takes roughly 8 minutes and 20 seconds to reach Earth.',
      'The Sun accounts for 99.86% of all mass in the Solar System.',
      'Its outer corona burns hotter than 1,000,000 °C—far hotter than the surface.'
    ],
    missions: [
      { name: 'Aditya-L1', agency: 'ISRO', year: 2023, summary: 'India’s first solar observatory stationed at Sun-Earth L1 to study the corona and solar wind.' },
      { name: 'Parker Solar Probe', agency: 'NASA', year: 2018, summary: 'Closest human-made spacecraft to the Sun, diving directly through the upper solar corona.' },
      { name: 'Solar Orbiter', agency: 'ESA', year: 2020, summary: 'First mission capturing high-latitude images of the Sun’s polar regions.' }
    ]
  },
  {
    id: 'mercury',
    order: 1,
    isPlanet: true,
    name: 'Mercury',
    type: 'Terrestrial Planet',
    category: 'terrestrial',
    tagline: 'Swift Cratered World',
    colour: '#a8a29e',
    glowColour: 'rgba(168, 162, 158, 0.35)',
    texture: './assets/textures/planets/mercury.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #d6d3d1 0%, #8b8681 55%, #3d3a37 100%)',
    diameterKm: 4879,
    massKg: 3.301e23,
    massLabel: '3.301 × 10²³ kg',
    earthMassRatio: 0.055,
    distanceKm: 57909050,
    distanceAU: 0.387,
    orbitalPeriodDays: 87.97,
    orbitalPeriodLabel: '88.0 Earth days',
    orbitalVelocityKms: 47.36,
    dayLengthHours: 1407.6,
    dayLengthLabel: '58.6 Earth days',
    rotationDirection: 'prograde',
    axialTiltDeg: 0.03,
    moonsCount: 0,
    notableMoons: [],
    gravity: 3.7,
    meanTempC: 167,
    tempRangeLabel: '−180 °C to 430 °C',
    densityGcm3: 5.427,
    escapeVelocityKms: 4.25,
    discovery: 'Ancient (Prehistoric)',
    visualSizePx: 14,
    atmosphere: [
      { gas: 'Oxygen (Exosphere)', pct: 42 },
      { gas: 'Sodium', pct: 29 },
      { gas: 'Hydrogen & Helium', pct: 29 }
    ],
    overview:
      'Mercury is the smallest and innermost planet, racing around the Sun faster than any other world. Because it has almost no atmosphere, temperatures swing dramatically between scorching daylight and freezing night.',
    narration:
      'First stop: Mercury. Shrunk around a huge iron core, this cratered world finishes an entire year in just 88 Earth days—moving at a blistering 47.4 kilometers every second.',
    facts: [
      'A single solar day (sunrise to sunrise) on Mercury lasts 176 Earth days—twice as long as its year.',
      'Despite being closest to the Sun, Mercury is NOT the hottest planet (Venus is).',
      'Mercury’s massive iron core makes up roughly 85% of the planet’s radius.',
      'Water ice survives inside permanently shadowed craters at both poles.'
    ],
    missions: [
      { name: 'BepiColombo', agency: 'ESA', year: 2018, summary: 'Joint ESA/JAXA dual-orbiter mission mapping Mercury’s surface and magnetic field.' },
      { name: 'MESSENGER', agency: 'NASA', year: 2004, summary: 'First spacecraft to orbit Mercury, confirming polar water ice deposits.' }
    ]
  },
  {
    id: 'venus',
    order: 2,
    isPlanet: true,
    name: 'Venus',
    type: 'Terrestrial Planet',
    category: 'terrestrial',
    tagline: 'Earth’s Superheated Twin',
    colour: '#eab308',
    glowColour: 'rgba(234, 179, 8, 0.42)',
    texture: './assets/textures/planets/venus.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #fde68a 0%, #ca8a04 56%, #5c3a04 100%)',
    diameterKm: 12104,
    massKg: 4.867e24,
    massLabel: '4.867 × 10²⁴ kg',
    earthMassRatio: 0.815,
    distanceKm: 108208000,
    distanceAU: 0.723,
    orbitalPeriodDays: 224.7,
    orbitalPeriodLabel: '224.7 Earth days',
    orbitalVelocityKms: 35.02,
    dayLengthHours: -5832.5,
    dayLengthLabel: '243 days (retrograde)',
    rotationDirection: 'retrograde',
    axialTiltDeg: 177.36,
    moonsCount: 0,
    notableMoons: [],
    gravity: 8.87,
    meanTempC: 464,
    tempRangeLabel: '464 °C mean (lead melts)',
    densityGcm3: 5.243,
    escapeVelocityKms: 10.36,
    discovery: 'Ancient (Prehistoric)',
    visualSizePx: 20,
    atmosphere: [
      { gas: 'Carbon Dioxide (CO₂)', pct: 96.5 },
      { gas: 'Nitrogen (N₂)', pct: 3.4 },
      { gas: 'Sulfur Dioxide & Trace', pct: 0.1 }
    ],
    overview:
      'Nearly identical to Earth in size, Venus is trapped in a runaway greenhouse effect beneath thick clouds of sulfuric acid. It is the hottest planet in our Solar System and rotates backwards.',
    narration:
      'Venus is Earth’s twin in size—but a scorching furnace under 92 times Earth’s air pressure. Its thick carbon-dioxide blanket holds heat at 464 degrees Celsius day and night.',
    facts: [
      'Venus is the hottest planet in the Solar System at 464 °C—hot enough to melt lead.',
      'It spins backwards (retrograde), so the Sun rises in the west and sets in the east.',
      'One sidereal rotation (243 Earth days) takes longer than one Venusian year (225 days).',
      'Atmospheric pressure at the surface equals standing 900 meters underwater on Earth.'
    ],
    missions: [
      { name: 'Akatsuki', agency: 'JAXA', year: 2010, summary: 'Weather orbiter studying Venus’s super-rotating cloud decks.' },
      { name: 'Magellan', agency: 'NASA', year: 1989, summary: 'Radar-mapped 98% of Venus’s volcanic surface through thick clouds.' },
      { name: 'Shukrayaan-1 (Planned)', agency: 'ISRO', year: 2028, summary: 'Proposed Indian orbiter to investigate Venus’s atmosphere and geology.' }
    ]
  },
  {
    id: 'earth',
    order: 3,
    isPlanet: true,
    name: 'Earth',
    type: 'Terrestrial Planet',
    category: 'terrestrial',
    tagline: 'The Blue Marble · Ocean World',
    colour: '#38bdf8',
    glowColour: 'rgba(56, 189, 248, 0.5)',
    texture: './assets/textures/planets/earth.jpg',
    cloudsTexture: './assets/textures/planets/earth-clouds.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #7dd3fc 0%, #0284c7 48%, #0f172a 100%)',
    diameterKm: 12742,
    massKg: 5.972e24,
    massLabel: '5.972 × 10²⁴ kg',
    earthMassRatio: 1.0,
    distanceKm: 149598023,
    distanceAU: 1.0,
    orbitalPeriodDays: 365.25,
    orbitalPeriodLabel: '365.25 days (1 yr)',
    orbitalVelocityKms: 29.78,
    dayLengthHours: 23.93,
    dayLengthLabel: '23h 56m',
    rotationDirection: 'prograde',
    axialTiltDeg: 23.44,
    moonsCount: 1,
    notableMoons: ['Moon (Luna)'],
    gravity: 9.81,
    meanTempC: 15,
    tempRangeLabel: '−89 °C to 56 °C (15 °C avg)',
    densityGcm3: 5.514,
    escapeVelocityKms: 11.19,
    discovery: 'Our Home World',
    visualSizePx: 22,
    moonLinkId: 'moon',
    moonLinkLabel: 'Inspect Moon',
    satellites: [{ id: 'moon', name: 'Moon', colour: '#cbd5e1', radiusPx: 20, sizePx: 6, periodSec: 2.2 }],
    atmosphere: [
      { gas: 'Nitrogen (N₂)', pct: 78.1 },
      { gas: 'Oxygen (O₂)', pct: 20.9 },
      { gas: 'Argon & CO₂', pct: 1.0 }
    ],
    overview:
      'Earth is the only known world harboring liquid surface oceans, breathable oxygen-rich air, and life. Active plate tectonics, a protective magnetosphere, and a stabilizing Moon preserve its temperate climate.',
    narration:
      'Home sweet home. Sitting at exactly one Astronomical Unit from the Sun, Earth is the densest planet in the Solar System and the only known oasis of liquid water and life.',
    facts: [
      'Earth is the densest planet in the Solar System at 5.514 g/cm³.',
      'About 71% of Earth’s surface is covered by liquid water oceans.',
      'Our 23.44° axial tilt creates the four seasons across both hemispheres.',
      'Earth’s magnetic field deflects charged solar-wind particles, producing auroras.'
    ],
    missions: [
      { name: 'ISS', agency: 'NASA', year: 1998, summary: 'Continuously inhabited orbital laboratory operated by five partner space agencies.' },
      { name: 'Copernicus Sentinel', agency: 'ESA', year: 2014, summary: 'Fleet of satellites tracking climate, oceans, forests, and air quality.' },
      { name: 'Gaganyaan (Upcoming)', agency: 'ISRO', year: 2026, summary: 'India’s human spaceflight program preparing crewed low-Earth-orbit missions.' }
    ]
  },
  {
    id: 'moon',
    order: 3.5,
    isPlanet: false,
    parentId: 'earth',
    name: 'Moon',
    type: 'Natural Satellite of Earth',
    category: 'satellite',
    tagline: 'Luna · Tidal Companion',
    colour: '#cbd5e1',
    glowColour: 'rgba(203, 213, 225, 0.35)',
    texture: './assets/textures/planets/moon.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #f1f5f9 0%, #94a3b8 58%, #334155 100%)',
    diameterKm: 3474,
    massKg: 7.342e22,
    massLabel: '7.342 × 10²² kg',
    earthMassRatio: 0.0123,
    distanceKm: 384400,
    distanceAU: 1.0,
    distanceNote: '384,400 km from Earth',
    orbitalPeriodDays: 27.32,
    orbitalPeriodLabel: '27.3 days (around Earth)',
    orbitalVelocityKms: 1.02,
    dayLengthHours: 655.7,
    dayLengthLabel: '27.3 d (tidally locked)',
    rotationDirection: 'prograde',
    axialTiltDeg: 6.68,
    moonsCount: 0,
    notableMoons: [],
    gravity: 1.62,
    meanTempC: -23,
    tempRangeLabel: '−173 °C to 127 °C',
    densityGcm3: 3.344,
    escapeVelocityKms: 2.38,
    discovery: 'Ancient (Prehistoric)',
    visualSizePx: 9,
    moonLinkId: 'earth',
    moonLinkLabel: 'Back to Earth',
    atmosphere: [
      { gas: 'Ultra-thin Exosphere (He/Ar/Ne)', pct: 100 }
    ],
    overview:
      'Earth’s Moon drives our ocean tides and steadies our planet’s axial tilt. Heavily cratered highlands and dark volcanic maria preserve 4.5 billion years of Solar System history.',
    narration:
      'Orbiting 384,400 kilometers from Earth, our Moon keeps the same face turned toward us through tidal locking. In 2023, ISRO’s Chandrayaan-3 achieved humanity’s first soft landing near its south pole.',
    facts: [
      'The Moon is drifting away from Earth by about 3.8 cm every year.',
      'Its surface gravity is only 16.5% of Earth’s—you could jump 6 times higher.',
      'Because it is tidally locked, we only ever see ~59% of its surface from Earth.',
      'ISRO’s Chandrayaan-1 helped confirm water molecules inside lunar polar regions.'
    ],
    missions: [
      { name: 'Chandrayaan-3', agency: 'ISRO', year: 2023, summary: 'First mission in history to land safely near the lunar south pole region.' },
      { name: 'Apollo 11', agency: 'NASA', year: 1969, summary: 'First crewed lunar landing, delivering Neil Armstrong and Buzz Aldrin to Tranquility Base.' },
      { name: 'Artemis II (Planned)', agency: 'NASA', year: 2026, summary: 'Next-generation crewed lunar flyby paving the way for sustained exploration.' }
    ]
  },
  {
    id: 'mars',
    order: 4,
    isPlanet: true,
    name: 'Mars',
    type: 'Terrestrial Planet',
    category: 'terrestrial',
    tagline: 'The Red Planet',
    colour: '#ea580c',
    glowColour: 'rgba(234, 88, 12, 0.42)',
    texture: './assets/textures/planets/mars.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #fb923c 0%, #c2410c 55%, #431407 100%)',
    diameterKm: 6779,
    massKg: 6.417e23,
    massLabel: '6.417 × 10²³ kg',
    earthMassRatio: 0.107,
    distanceKm: 227939200,
    distanceAU: 1.524,
    orbitalPeriodDays: 686.98,
    orbitalPeriodLabel: '687.0 Earth days (1.88 yr)',
    orbitalVelocityKms: 24.07,
    dayLengthHours: 24.62,
    dayLengthLabel: '24h 37m (1 Sol)',
    rotationDirection: 'prograde',
    axialTiltDeg: 25.19,
    moonsCount: 2,
    notableMoons: ['Phobos', 'Deimos'],
    gravity: 3.72,
    meanTempC: -65,
    tempRangeLabel: '−140 °C to 20 °C',
    densityGcm3: 3.933,
    escapeVelocityKms: 5.03,
    discovery: 'Ancient (Prehistoric)',
    visualSizePx: 17,
    atmosphere: [
      { gas: 'Carbon Dioxide (CO₂)', pct: 95.3 },
      { gas: 'Nitrogen (N₂)', pct: 2.7 },
      { gas: 'Argon & Oxygen', pct: 2.0 }
    ],
    overview:
      'Colored crimson by iron-oxide dust, Mars hosts the Solar System’s tallest volcano (Olympus Mons) and grandest canyon system (Valles Marineris). Ancient deltas show liquid water once flowed on its surface.',
    narration:
      'Welcome to Mars—half the size of Earth, with a day nearly identical to ours at 24 hours and 37 minutes. Giant dust storms sweep across volcanoes three times taller than Mount Everest.',
    facts: [
      'Olympus Mons towers 21.9 km high—nearly 2.5 times Mount Everest.',
      'Valles Marineris stretches over 4,000 km, wide enough to span the United States.',
      'A Martian sunset appears blue because fine dust scatters red light away.',
      'ISRO’s Mangalyaan reached Mars orbit on its very first attempt in 2014.'
    ],
    missions: [
      { name: 'Mangalyaan (MOM)', agency: 'ISRO', year: 2013, summary: 'Made India the first nation to succeed at Mars orbit on its maiden attempt.' },
      { name: 'Perseverance & Ingenuity', agency: 'NASA', year: 2020, summary: 'Explores Jezero Crater and achieved the first powered flight on another planet.' },
      { name: 'Mars Express', agency: 'ESA', year: 2003, summary: 'Long-running orbiter mapping surface mineralogy and subsurface water ice.' }
    ]
  },
  {
    id: 'jupiter',
    order: 5,
    isPlanet: true,
    name: 'Jupiter',
    type: 'Gas Giant',
    category: 'gas-giant',
    tagline: 'King of the Planets',
    colour: '#d97706',
    glowColour: 'rgba(217, 119, 6, 0.4)',
    texture: './assets/textures/planets/jupiter.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #f3d2b3 0%, #c08457 48%, #59321b 100%)',
    diameterKm: 139820,
    massKg: 1.898e27,
    massLabel: '1.898 × 10²⁷ kg',
    earthMassRatio: 317.8,
    distanceKm: 778570000,
    distanceAU: 5.204,
    orbitalPeriodDays: 4332.59,
    orbitalPeriodLabel: '11.86 Earth years',
    orbitalVelocityKms: 13.07,
    dayLengthHours: 9.92,
    dayLengthLabel: '9h 55m (fastest)',
    rotationDirection: 'prograde',
    axialTiltDeg: 3.13,
    moonsCount: 95,
    notableMoons: ['Io', 'Europa', 'Ganymede', 'Callisto'],
    gravity: 24.79,
    meanTempC: -110,
    tempRangeLabel: '−110 °C cloud tops',
    densityGcm3: 1.326,
    escapeVelocityKms: 59.5,
    discovery: 'Ancient (Prehistoric)',
    visualSizePx: 44,
    satellites: [
      { id: 'io', name: 'Io', colour: '#facc15', radiusPx: 29, sizePx: 4, periodSec: 1.6 },
      { id: 'europa', name: 'Europa', colour: '#e2e8f0', radiusPx: 34, sizePx: 4, periodSec: 2.8 },
      { id: 'ganymede', name: 'Ganymede', colour: '#cbd5e1', radiusPx: 40, sizePx: 5, periodSec: 4.5 },
      { id: 'callisto', name: 'Callisto', colour: '#94a3b8', radiusPx: 46, sizePx: 4, periodSec: 7.2 }
    ],
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 89.8 },
      { gas: 'Helium (He)', pct: 10.2 }
    ],
    overview:
      'More than twice as massive as all other planets combined, Jupiter spins in under 10 hours—creating striped ammonia cloud bands and the centuries-old Great Red Spot storm.',
    narration:
      'Cross the Asteroid Belt and you meet Jupiter, king of the planets. Over 11 Earths could fit across its equator, and its four Galilean moons form a miniature solar system of their own.',
    facts: [
      'Jupiter has the shortest day of any planet at just 9 hours 55 minutes.',
      'The Great Red Spot is a raging anticyclone wider than the entire Earth.',
      'Its moon Ganymede is the largest moon in the Solar System—bigger than Mercury.',
      'Europa hides a salty global liquid ocean beneath its icy crust.'
    ],
    missions: [
      { name: 'Juno', agency: 'NASA', year: 2011, summary: 'Polar orbiter probing Jupiter’s deep atmosphere, gravity, and intense magnetosphere.' },
      { name: 'JUICE', agency: 'ESA', year: 2023, summary: 'Voyaging to study Jupiter’s icy ocean moons Ganymede, Europa, and Callisto.' },
      { name: 'Voyager 1', agency: 'NASA', year: 1977, summary: 'Discovered active volcanoes on Io and Jupiter’s faint dusty ring system.' }
    ]
  },
  {
    id: 'saturn',
    order: 6,
    isPlanet: true,
    name: 'Saturn',
    type: 'Gas Giant',
    category: 'gas-giant',
    tagline: 'The Ringed Jewel',
    colour: '#e5c07b',
    glowColour: 'rgba(229, 192, 123, 0.42)',
    texture: './assets/textures/planets/saturn.jpg',
    ringTexture: './assets/textures/planets/saturn-ring-disc.png',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #f5e6c4 0%, #d4b072 55%, #5c4620 100%)',
    diameterKm: 116460,
    massKg: 5.683e26,
    massLabel: '5.683 × 10²⁶ kg',
    earthMassRatio: 95.16,
    distanceKm: 1433530000,
    distanceAU: 9.583,
    orbitalPeriodDays: 10759.22,
    orbitalPeriodLabel: '29.45 Earth years',
    orbitalVelocityKms: 9.68,
    dayLengthHours: 10.7,
    dayLengthLabel: '10h 42m',
    rotationDirection: 'prograde',
    axialTiltDeg: 26.73,
    moonsCount: 146,
    notableMoons: ['Titan', 'Enceladus', 'Rhea', 'Iapetus'],
    gravity: 10.44,
    meanTempC: -140,
    tempRangeLabel: '−140 °C cloud tops',
    densityGcm3: 0.687,
    escapeVelocityKms: 35.5,
    discovery: 'Ancient (Prehistoric)',
    visualSizePx: 37,
    hasRings: true,
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 96.3 },
      { gas: 'Helium (He)', pct: 3.3 },
      { gas: 'Methane & Ammonia', pct: 0.4 }
    ],
    overview:
      'Adorned with shimmering water-ice rings spanning 282,000 km yet only tens of meters thick, Saturn has the lowest density of any planet—lower than liquid water—and holds the most confirmed moons.',
    narration:
      'Here stands Saturn, the jewel of our Solar System. Its iconic rings are made of billions of ice and rock fragments, while its record 146 moons include haze-covered Titan and geyser-spouting Enceladus.',
    facts: [
      'Saturn has the MOST confirmed moons in the Solar System (146 recognized).',
      'With a density of 0.687 g/cm³, it is less dense than liquid water.',
      'Its main ring system spans 282,000 km wide but averages just 10–30 meters thick.',
      'A mysterious hexagon-shaped jet stream swirls permanently at its north pole.'
    ],
    missions: [
      { name: 'Cassini-Huygens', agency: 'NASA', year: 1997, summary: 'Orbited Saturn for 13 years and landed the ESA Huygens probe on Titan.' },
      { name: 'Voyager 2', agency: 'NASA', year: 1977, summary: 'Revealed fine braided structure and shepherd moons inside Saturn’s rings.' }
    ]
  },
  {
    id: 'uranus',
    order: 7,
    isPlanet: true,
    name: 'Uranus',
    type: 'Ice Giant',
    category: 'ice-giant',
    tagline: 'The Sideways Ice Giant',
    colour: '#67e8f9',
    glowColour: 'rgba(103, 232, 249, 0.42)',
    texture: './assets/textures/planets/uranus.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #cffafe 0%, #22d3ee 50%, #155e75 100%)',
    diameterKm: 50724,
    massKg: 8.681e25,
    massLabel: '8.681 × 10²⁵ kg',
    earthMassRatio: 14.54,
    distanceKm: 2872460000,
    distanceAU: 19.201,
    orbitalPeriodDays: 30688.5,
    orbitalPeriodLabel: '84.0 Earth years',
    orbitalVelocityKms: 6.8,
    dayLengthHours: -17.24,
    dayLengthLabel: '17h 14m (retrograde)',
    rotationDirection: 'retrograde',
    axialTiltDeg: 97.77,
    moonsCount: 28,
    notableMoons: ['Titania', 'Oberon', 'Miranda', 'Ariel'],
    gravity: 8.69,
    meanTempC: -195,
    tempRangeLabel: '−224 °C coldest recorded',
    densityGcm3: 1.27,
    escapeVelocityKms: 21.3,
    discovery: '1781 · William Herschel',
    visualSizePx: 27,
    hasRings: true,
    faintRing: true,
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 82.5 },
      { gas: 'Helium (He)', pct: 15.2 },
      { gas: 'Methane (CH₄)', pct: 2.3 }
    ],
    overview:
      'Tilted an astonishing 97.77°, Uranus effectively rolls around the Sun on its side. Methane gas absorbs red light, giving this frigid ice giant its calm pale-cyan glow and faint vertical rings.',
    narration:
      'Uranus was the first planet discovered with a telescope in 1781. Knocked almost completely onto its side, each pole experiences 42 straight years of sunlight followed by 42 years of darkness.',
    facts: [
      'Uranus holds the record for the coldest planetary atmospheric temperature: −224 °C.',
      'Its extreme 97.77° axial tilt creates 42-year-long polar summers and winters.',
      'Many of its 28 moons are named after characters by Shakespeare and Alexander Pope.',
      'It was the first planet found by telescope rather than naked-eye observation.'
    ],
    missions: [
      { name: 'Voyager 2', agency: 'NASA', year: 1977, summary: 'Only spacecraft ever to fly past Uranus (1986), discovering 11 new moons and faint rings.' }
    ]
  },
  {
    id: 'neptune',
    order: 8,
    isPlanet: true,
    name: 'Neptune',
    type: 'Ice Giant',
    category: 'ice-giant',
    tagline: 'The Supersonic Wind World',
    colour: '#3b82f6',
    glowColour: 'rgba(59, 130, 246, 0.48)',
    texture: './assets/textures/planets/neptune.jpg',
    fallbackGradient: 'radial-gradient(circle at 35% 32%, #93c5fd 0%, #2563eb 50%, #1e1b4b 100%)',
    diameterKm: 49244,
    massKg: 1.024e26,
    massLabel: '1.024 × 10²⁶ kg',
    earthMassRatio: 17.15,
    distanceKm: 4495060000,
    distanceAU: 30.047,
    orbitalPeriodDays: 60182.0,
    orbitalPeriodLabel: '164.8 Earth years',
    orbitalVelocityKms: 5.43,
    dayLengthHours: 16.11,
    dayLengthLabel: '16h 07m',
    rotationDirection: 'prograde',
    axialTiltDeg: 28.32,
    moonsCount: 16,
    notableMoons: ['Triton', 'Proteus', 'Nereid'],
    gravity: 11.15,
    meanTempC: -200,
    tempRangeLabel: '−200 °C mean cloud top',
    densityGcm3: 1.638,
    escapeVelocityKms: 23.5,
    discovery: '1846 · Mathematical Prediction',
    visualSizePx: 26,
    atmosphere: [
      { gas: 'Hydrogen (H₂)', pct: 80.0 },
      { gas: 'Helium (He)', pct: 19.0 },
      { gas: 'Methane (CH₄)', pct: 1.0 }
    ],
    overview:
      'Found through pure mathematics in 1846 before being spotted by telescope, Neptune orbits 30 times farther from the Sun than Earth and whips supersonic winds exceeding 2,100 km/h across cobalt clouds.',
    narration:
      'Last stop on our planetary tour: Neptune, 4.5 billion kilometers from the Sun. One Neptune year lasts 164.8 Earth years—meaning Neptune completed its first full orbit since its 1846 discovery in 2011.',
    facts: [
      'Neptune has the fastest sustained winds in the Solar System: over 2,100 km/h.',
      'It was the first planet located using mathematical predictions instead of direct sky search.',
      'One Neptunian year takes 164.8 Earth years—over 684× longer than Mercury’s year.',
      'Its largest moon Triton orbits backwards and erupts icy nitrogen geysers.'
    ],
    missions: [
      { name: 'Voyager 2', agency: 'NASA', year: 1977, summary: 'Only spacecraft to visit Neptune (1989), photographing the Great Dark Spot and Triton.' }
    ]
  }
];
const EARTH = CELESTIAL_BODIES.find((b) => b.id === 'earth');
function getBodyById(id) {
  return CELESTIAL_BODIES.find((b) => b.id === id) || null;
}
function getOrderedPlanets() {
  return CELESTIAL_BODIES.filter((b) => b.isPlanet).sort((a, b) => a.order - b.order);
}

/**
 * Compressed distance scaling (square-root mapping) keeps all 8 orbits
 * readable on a single desktop viewport while preserving monotonic order.
 */
function getCompressedOrbitPx(au, maxRadius = 350) {
  if (au <= 0) return 0;
  const maxAuSqrt = Math.sqrt(30.047);
  const minPx = 62;
  return minPx + (Math.sqrt(au) / maxAuSqrt) * (maxRadius - minPx);
}

/**
 * Realistic AU-proportional scaling (linear). Shows the true vastness between
 * the cramped inner rocky worlds and the distant outer giants.
 */
function getRealisticOrbitPx(au, maxRadius = 1180) {
  if (au <= 0) return 0;
  const minSunClearance = 52;
  return minSunClearance + (au / 30.047) * (maxRadius - minSunClearance);
}

/**
 * Returns orbital period in seconds at the requested simulation speed multiplier.
 * Ratios strictly preserve NASA sidereal values (Neptune = 164.77x Earth = 684.1x Mercury).
 */
function getOrbitDurationSeconds(body, speed = 1) {
  if (!body.orbitalPeriodDays || speed <= 0) return 0;
  return (body.orbitalPeriodDays / 365.25) * BASE_EARTH_ORBIT_SECONDS / speed;
}

/**
 * "What if you landed on..." calculator using surface gravity ratio vs Earth.
 */
function calcLandingStats(earthWeightKg, earthJumpCm, body) {
  const ratio = body.gravity / EARTH.gravity;
  const weightKg = earthWeightKg * ratio;
  const jumpCm = earthJumpCm / ratio;
  return {
    gravityRatio: ratio,
    weightKg,
    jumpCm,
    jumpMeters: jumpCm / 100
  };
}

// --- js/storage.js ---
/**
 * Safe LocalStorage wrapper for Solar System Explorer.
 * Handles private browsing, storage quota errors, and corrupted JSON cleanly.
 */

const STORAGE_KEY = 'solar-system-explorer-v2';

const DEFAULT_STATE = {
  prefs: {
    speed: 1,
    paused: false,
    scaleMode: 'compressed', // 'compressed' | 'realistic'
    tiltMode: 'tilted',      // 'tilted' | 'topdown'
    showOrbits: true,
    showLabels: true,
    showMoons: true,
    theme: 'dark',           // 'dark' | 'day-sky'
    viewMode: 'system',      // 'system' | 'journey'
    lastVisitedId: null
  },
  visitedIds: [],
  bookmarks: [],
  compareIds: ['earth', 'mars', 'jupiter', 'saturn'],
  quizStats: {
    bestScore: 0,
    bestPct: 0,
    bestStreak: 0,
    attempts: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    lastResult: null
  }
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      prefs: { ...DEFAULT_STATE.prefs, ...(parsed.prefs || {}) },
      visitedIds: Array.isArray(parsed.visitedIds) ? parsed.visitedIds : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      compareIds: Array.isArray(parsed.compareIds) && parsed.compareIds.length
        ? parsed.compareIds.slice(0, 4)
        : [...DEFAULT_STATE.compareIds],
      quizStats: { ...DEFAULT_STATE.quizStats, ...(parsed.quizStats || {}) }
    };
  } catch {
    return deepClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode restrictions safely.
  }
}
function getPrefs() {
  return loadState().prefs;
}
function updatePrefs(patch) {
  const state = loadState();
  state.prefs = { ...state.prefs, ...patch };
  saveState(state);
  return state.prefs;
}
function getVisitedIds() {
  return loadState().visitedIds;
}
function markVisited(id) {
  const state = loadState();
  if (!state.visitedIds.includes(id)) {
    state.visitedIds.push(id);
  }
  state.prefs.lastVisitedId = id;
  saveState(state);
  return state.visitedIds;
}
function getBookmarks() {
  return loadState().bookmarks;
}
function toggleBookmark(factKey) {
  const state = loadState();
  const idx = state.bookmarks.indexOf(factKey);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
  } else {
    state.bookmarks.push(factKey);
  }
  saveState(state);
  return state.bookmarks;
}
function getCompareIds() {
  return loadState().compareIds;
}
function saveCompareIds(ids) {
  const state = loadState();
  state.compareIds = Array.from(new Set(ids)).slice(0, 4);
  saveState(state);
  return state.compareIds;
}
function getQuizStats() {
  return loadState().quizStats;
}
function recordQuizResult(score, total, bestStreakInRun) {
  const state = loadState();
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const s = state.quizStats;
  s.attempts += 1;
  s.totalCorrect += score;
  s.totalAnswered += total;
  if (pct > s.bestPct || (pct === s.bestPct && score > s.bestScore)) {
    s.bestPct = pct;
    s.bestScore = score;
  }
  if (bestStreakInRun > s.bestStreak) {
    s.bestStreak = bestStreakInRun;
  }
  s.lastResult = { score, total, pct, date: new Date().toISOString() };
  saveState(state);
  return s;
}
function resetAllStorage() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors.
  }
  return deepClone(DEFAULT_STATE);
}

// --- js/solar-canvas.js ---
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

const SPECTRAL_COLOURS = [
  'rgba(180, 208, 255,',
  'rgba(235, 242, 255,',
  'rgba(255, 248, 232,',
  'rgba(255, 224, 178,',
  'rgba(255, 198, 168,'
];
class SolarCanvasEngine {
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

// --- js/ui.js ---
/**
 * DOM Rendering Layer — Pure CSS3 Orrery, Mobile Vertical Journey,
 * Planet Detail Drawer, Gravity Calculator, Mission Timeline, and Fact Cards.
 */


/**
 * Renders a photorealistic CSS 3D globe using optimized local equirectangular
 * NASA textures with seamless fallback gradients (zero WebGL required).
 */
function renderGlobeHtml(body, sizePx, { spin = true, showRings = true, extraClass = '' } = {}) {
  const isSun = body.id === 'sun';
  const ringMarkup =
    showRings && body.hasRings
      ? body.ringTexture
        ? `<img class="saturn-ring-disc" src="${body.ringTexture}" alt="" aria-hidden="true" loading="lazy" />`
        : `<span class="uranus-ring" aria-hidden="true"></span>`
      : '';
  const cloudMarkup = body.cloudsTexture
    ? `<span class="planet-clouds ${spin ? 'is-spinning' : ''}" style="background-image:url('${body.cloudsTexture}')"></span>`
    : '';
  const style = [
    `width:${sizePx}px`,
    `height:${sizePx}px`,
    `--fallback:${body.fallbackGradient}`,
    `--glow:${body.glowColour}`
  ].join(';');

  return `
    <span class="globe-wrap ${isSun ? 'is-sun' : ''} ${body.faintRing ? 'is-uranus' : ''} ${extraClass}" style="${style}">
      ${ringMarkup}
      <span class="planet-sphere ${isSun ? 'sun-sphere' : ''} ${spin ? 'is-spinning' : ''} ${body.rotationDirection === 'retrograde' ? 'is-retro' : ''}"
            style="background-image:url('${body.texture}'), ${body.fallbackGradient}">
        ${cloudMarkup}
        ${isSun ? '' : '<span class="planet-terminator" aria-hidden="true"></span>'}
      </span>
    </span>
  `;
}

/**
 * Renders the pure-CSS GPU-composited Solar System Orrery.
 */
function renderSystemOrrery(stageEl, state, handlers) {
  const planets = getOrderedPlanets();
  const baseMax = Math.min(window.innerWidth, window.innerHeight - 170) * 0.44;
  const compressedMax = Math.max(200, Math.min(370, baseMax));
  const realisticMax = 1120;
  const maxR = state.scaleMode === 'realistic' ? realisticMax : compressedMax;

  const getR = (au) =>
    state.scaleMode === 'realistic'
      ? getRealisticOrbitPx(au, maxR)
      : getCompressedOrbitPx(au, maxR);

  const marsR = getR(1.524);
  const jupiterR = getR(5.204);
  const beltInner = marsR + (jupiterR - marsR) * 0.25;
  const beltOuter = marsR + (jupiterR - marsR) * 0.62;

  const sun = getBodyById('sun');
  const sunSize = state.scaleMode === 'realistic' ? 68 : 74;

  // Compute readable scale readout for UI badge
  const neptuneR = getR(30.047);
  const millionKmPerPx = ((30.047 * 149.598) / neptuneR).toFixed(1);

  const orbitsHtml = planets
    .map((p, idx) => {
      const r = getR(p.distanceAU);
      const size = state.scaleMode === 'realistic' ? Math.max(10, p.visualSizePx * 0.72) : p.visualSizePx;
      const dur = state.paused ? 0 : getOrbitDurationSeconds(p, state.speed);
      const startDeg = ((idx * 51) + 18) % 360;
      const isSelected = state.selectedId === p.id;
      const isVisited = getVisitedIds().includes(p.id);
      const moonsHtml =
        state.showMoons && p.satellites
          ? p.satellites
              .map(
                (m, mIdx) => `
            <span class="moon-orbit" style="--m-r:${m.radiusPx}px;--m-dur:${(m.periodSec / Math.max(0.25, Math.min(state.speed, 10))).toFixed(2)}s;--m-delay:-${mIdx * 0.7}s;animation-play-state:${state.paused ? 'paused' : 'running'}">
              <span class="moon-dot" style="width:${m.sizePx}px;height:${m.sizePx}px;background:${m.colour}" title="${m.name}"></span>
            </span>`
              )
              .join('')
          : '';

      return `
        <div class="orbit-ring ${state.showOrbits ? '' : 'no-line'} ${isSelected ? 'is-focused' : ''}"
             style="--orbit-r:${r.toFixed(1)}px;--orbit-dur:${dur ? dur.toFixed(2) : 99999}s;--start-deg:${startDeg}deg;--play-state:${state.paused ? 'paused' : 'running'}">
          <div class="orbit-arm">
            <div class="planet-node ${isSelected ? 'is-selected' : ''}" data-body="${p.id}">
              ${moonsHtml}
              <button type="button"
                      class="planet-hit"
                      data-select-body="${p.id}"
                      aria-label="${p.name}${isVisited ? ' (visited)' : ''} — ${p.type}, ${p.distanceAU} AU from Sun. Press Enter for details."
                      style="--node-size:${size}px">
                ${renderGlobeHtml(p, size, { spin: !state.paused, showRings: true })}
              </button>
              <span class="orbit-label ${state.showLabels ? '' : 'is-hidden'} ${state.selectedId && !isSelected ? 'is-dimmed' : ''}" aria-hidden="true">${p.name}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const sunRingHtml = state.selectedId === 'sun' ? '<span class="sun-focus-ring" aria-hidden="true"></span>' : '';

  stageEl.innerHTML = `
    <div class="orrery-pan" style="--pan-x:${(state.panX || 0).toFixed(1)}px;--pan-y:${(state.panY || 0).toFixed(1)}px">
      <div class="orrery-plane ${state.tiltMode === 'tilted' ? 'is-tilted' : 'is-topdown'}" style="--zoom:${state.zoom}">
        <div class="sun-anchor">
          ${sunRingHtml}
          <button type="button"
                  class="planet-hit sun-hit ${state.selectedId === 'sun' ? 'is-selected' : ''}"
                  data-select-body="sun"
                  aria-label="Sun — G-Type Main-Sequence Star. Press Enter for details.">
            ${renderGlobeHtml(sun, sunSize, { spin: !state.paused, showRings: false })}
          </button>
          <span class="orbit-label sun-label ${state.showLabels ? '' : 'is-hidden'} ${state.selectedId && state.selectedId !== 'sun' ? 'is-dimmed' : ''}" aria-hidden="true">Sun</span>
        </div>
        ${orbitsHtml}
      </div>
    </div>
  `;

  stageEl.querySelectorAll('[data-select-body]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      handlers.onSelect(btn.dataset.selectBody);
    });
  });

  return { beltInner, beltOuter, millionKmPerPx, maxR: neptuneR };
}

/**
 * Renders the responsive vertical scrollable "Space Journey" (default on ≤768px phones).
 */
function renderJourneyView(rootEl, { onSelect, onBackToSystem, visitedIds }) {
  rootEl.innerHTML = `
    <div class="subpage-back-row">
      <button type="button" class="btn-back-overview" id="btn-journey-back">← Back to Solar System Orbits</button>
    </div>
    <div class="section-head">
      <div>
        <p class="eyebrow">Mobile-Friendly Exploration</p>
        <h2>Vertical Solar System Journey</h2>
        <p class="section-sub">Scroll outward from the Sun to Neptune—built so small screens (320px–375px) remain crystal clear with zero horizontal overflow.</p>
      </div>
    </div>

    <div class="journey-rail">
      ${CELESTIAL_BODIES.map((b, i) => {
        const size = Math.min(86, Math.max(30, Math.round(b.visualSizePx * 1.45)));
        const visited = visitedIds.includes(b.id);
        const showBeltAfter = b.id === 'mars';
        return `
          <article class="glass-card journey-card" data-journey="${b.id}">
            <div class="journey-marker" style="background:${b.colour}" aria-hidden="true"></div>
            <div class="journey-media">
              ${renderGlobeHtml(b, size, { spin: true, showRings: true })}
            </div>
            <div class="journey-body">
              <div class="journey-meta">
                <span class="type-pill">${b.type}</span>
                <span class="au-pill">${b.id === 'sun' ? '0 AU' : b.id === 'moon' ? '384,400 km from Earth' : `${b.distanceAU} AU`}</span>
                ${visited ? '<span class="visited-pill">✓ Visited</span>' : ''}
              </div>
              <h3>${i + 1}. ${b.name}</h3>
              <p>${b.overview}</p>
              <div class="journey-stats">
                <span><strong>Diameter:</strong> ${b.diameterKm.toLocaleString()} km</span>
                <span><strong>Temp:</strong> ${b.meanTempC} °C</span>
                <span><strong>Gravity:</strong> ${b.gravity} m/s²</span>
                <span><strong>Moons:</strong> ${b.moonsCount}</span>
              </div>
              <button type="button" class="btn-primary btn-sm" data-journey-open="${b.id}">Open Full Facts →</button>
            </div>
          </article>
          ${
            showBeltAfter
              ? `<div class="journey-belt-banner" role="note">✦ <strong>Main Asteroid Belt</strong> · 2.1 – 3.3 AU · Millions of rocky remnants between Mars and Jupiter</div>`
              : ''
          }
        `;
      }).join('')}
    </div>
  `;

  rootEl.querySelector('#btn-journey-back')?.addEventListener('click', () => onBackToSystem?.());
  rootEl.querySelectorAll('[data-journey-open]').forEach((btn) => {
    btn.addEventListener('click', () => onSelect(btn.dataset.journeyOpen));
  });
}

/**
 * Renders the Planet Detail Drawer with 15+ data points, Earth comparison bars,
 * fun facts, mission timeline, inline gravity calculator, and printable fact card.
 */
function renderDetailPanel(panelEl, body, { onClose, onSelect, onCompareAdd, onCycle }) {
  const visitedCount = getVisitedIds().length;
  const diaPct = Math.min(100, (body.diameterKm / 139820) * 100);
  const gravPct = Math.min(100, (body.gravity / 24.79) * 100);
  const earthDiaPct = Math.min(100, (EARTH.diameterKm / 139820) * 100);
  const earthGravPct = Math.min(100, (EARTH.gravity / 24.79) * 100);
  const defaultStats = calcLandingStats(60, 40, body);

  const specs = [
    ['Diameter', `${body.diameterKm.toLocaleString()} km`],
    ['Mass', body.massLabel],
    ['vs Earth Mass', `${body.earthMassRatio.toLocaleString()} M⊕`],
    ['Distance', body.distanceNote || (body.distanceAU === 0 ? 'Center (0 AU)' : `${(body.distanceKm / 1e6).toFixed(1)}M km (${body.distanceAU} AU)`)],
    ['Orbital Period', body.orbitalPeriodLabel],
    ['Day Length', body.dayLengthLabel],
    ['Rotation', body.rotationDirection === 'retrograde' ? 'Retrograde (backwards)' : 'Prograde'],
    ['Axial Tilt', `${body.axialTiltDeg}°`],
    ['Orbital Speed', body.orbitalVelocityKms ? `${body.orbitalVelocityKms} km/s` : '—'],
    ['Escape Velocity', `${body.escapeVelocityKms} km/s`],
    ['Surface Gravity', `${body.gravity} m/s²`],
    ['Mean Temp', `${body.meanTempC} °C`],
    ['Temp Range', body.tempRangeLabel],
    ['Density', `${body.densityGcm3} g/cm³`],
    ['Moons', `${body.moonsCount}${body.notableMoons.length ? ` (${body.notableMoons.slice(0, 2).join(', ')})` : ''}`],
    ['Discovery', body.discovery]
  ];

  panelEl.innerHTML = `
    <div class="panel-header">
      <div class="panel-title-wrap">
        <span class="type-pill">${body.type}</span>
        <h2 id="detail-title">${body.name}</h2>
        <p class="panel-tagline">${body.tagline}</p>
      </div>
      <button type="button" class="icon-btn" id="btn-close-detail" aria-label="Close detail panel (Esc)">×</button>
    </div>

    <div class="panel-action-row">
      <button type="button" class="btn-primary btn-sm" id="btn-back-orrery">← Back to Solar System</button>
      <button type="button" class="btn-secondary btn-sm" id="btn-add-compare">+ Compare</button>
      <button type="button" class="btn-secondary btn-sm" id="btn-print-card" title="Print Fact Card">Print</button>
    </div>

    <div class="panel-scroll">
      <div class="detail-hero">
        ${renderGlobeHtml(body, 112, { spin: true, showRings: true })}
        <div class="detail-hero-meta">
          <span class="visited-pill">Explored ${visitedCount} / ${CELESTIAL_BODIES.length}</span>
          <p>${body.overview}</p>
        </div>
      </div>

      <section class="panel-section">
        <h3>Key NASA Facts (${specs.length} Data Points)</h3>
        <div class="specs-grid">
          ${specs.map(([k, v]) => `<div class="spec-card"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
      </section>

      <section class="panel-section">
        <h3>Comparison vs Earth</h3>
        <div class="earth-comp-row">
          <div class="comp-label"><span>Diameter (${(body.diameterKm / EARTH.diameterKm).toFixed(2)}× Earth)</span><strong>${body.diameterKm.toLocaleString()} km</strong></div>
          <div class="bar-track dual"><div class="bar-fill" style="width:${body.id === 'sun' ? 100 : Math.max(3, diaPct)}%;background:${body.colour}"></div><span class="earth-tick" style="left:${earthDiaPct.toFixed(1)}%" title="Earth reference"></span></div>
        </div>
        <div class="earth-comp-row">
          <div class="comp-label"><span>Gravity (${(body.gravity / EARTH.gravity).toFixed(2)}× Earth)</span><strong>${body.gravity} m/s²</strong></div>
          <div class="bar-track dual"><div class="bar-fill" style="width:${body.id === 'sun' ? 100 : Math.max(3, gravPct)}%;background:${body.colour}"></div><span class="earth-tick" style="left:${earthGravPct.toFixed(1)}%" title="Earth reference"></span></div>
        </div>
      </section>

      <section class="panel-section">
        <h3>Atmosphere Composition</h3>
        <div class="atmo-list">
          ${body.atmosphere
            .map(
              (a) => `
            <div>
              <div class="comp-label"><span>${a.gas}</span><strong>${a.pct}%</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.max(2, a.pct)}%"></div></div>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="panel-section">
        <h3>Fun Facts</h3>
        <ul class="facts-ul">
          ${body.facts.map((f) => `<li>${f}</li>`).join('')}
        </ul>
      </section>

      <section class="panel-section">
        <h3>What if you landed on ${body.name}?</h3>
        <div class="inline-calc">
          <label for="detail-weight-input">Your Earth weight (kg):</label>
          <input id="detail-weight-input" type="number" min="1" max="500" step="1" value="60" />
          <div class="inline-calc-out" id="detail-calc-out">
            <span>Weight: <strong>${defaultStats.weightKg.toFixed(1)} kg</strong></span>
            <span>40 cm jump → <strong>${defaultStats.jumpMeters.toFixed(2)} m</strong></span>
          </div>
        </div>
      </section>

      <section class="panel-section">
        <h3>Notable Space Missions</h3>
        <div class="mission-mini-list">
          ${body.missions
            .map(
              (m) => `
            <div class="mission-mini">
              <div><strong>${m.name}</strong> <span class="agency-badge agency-${m.agency.toLowerCase()}">${m.agency} · ${m.year}</span></div>
              <p>${m.summary}</p>
            </div>`
            )
            .join('')}
        </div>
      </section>

      ${
        body.moonLinkId
          ? `<button type="button" class="btn-secondary full-w" id="btn-moon-jump">${body.moonLinkLabel} →</button>`
          : ''
      }
    </div>

    <div class="panel-footer">
      <button type="button" class="btn-secondary btn-sm" id="btn-prev-detail">‹ Prev</button>
      <button type="button" class="btn-secondary btn-sm" id="btn-next-detail">Next ›</button>
    </div>
  `;

  panelEl.querySelector('#btn-close-detail')?.addEventListener('click', onClose);
  panelEl.querySelector('#btn-back-orrery')?.addEventListener('click', onClose);
  panelEl.querySelector('#btn-add-compare')?.addEventListener('click', () => onCompareAdd(body.id));
  panelEl.querySelector('#btn-print-card')?.addEventListener('click', () => window.print());
  panelEl.querySelector('#btn-prev-detail')?.addEventListener('click', () => onCycle(-1));
  panelEl.querySelector('#btn-next-detail')?.addEventListener('click', () => onCycle(1));
  panelEl.querySelector('#btn-moon-jump')?.addEventListener('click', () => onSelect(body.moonLinkId));

  const wInput = panelEl.querySelector('#detail-weight-input');
  const wOut = panelEl.querySelector('#detail-calc-out');
  wInput?.addEventListener('input', () => {
    const val = Number(wInput.value);
    if (!Number.isFinite(val) || val <= 0 || val > 500) {
      wOut.innerHTML = `<span class="error-text">Enter a weight between 1 and 500 kg.</span>`;
      return;
    }
    const res = calcLandingStats(val, 40, body);
    wOut.innerHTML = `<span>Weight: <strong>${res.weightKg.toFixed(1)} kg</strong></span><span>40 cm jump → <strong>${res.jumpMeters.toFixed(2)} m</strong></span>`;
  });
}

/**
 * Renders the Lab view: Gravity/Jump Calculator, Mission Timeline, and Searchable Fact Cards.
 */
function renderLabView(rootEl, { onInspect }) {
  let weightKg = 60;
  let jumpCm = 40;
  let agencyFilter = 'ALL';
  let searchQuery = '';
  let onlyBookmarked = false;

  const allMissions = CELESTIAL_BODIES.flatMap((b) =>
    b.missions.map((m) => ({ ...m, bodyId: b.id, bodyName: b.name, colour: b.colour }))
  ).sort((a, b) => a.year - b.year);

  const allFacts = CELESTIAL_BODIES.flatMap((b) =>
    b.facts.map((fact, idx) => ({
      key: `${b.id}-${idx}`,
      bodyId: b.id,
      bodyName: b.name,
      type: b.type,
      colour: b.colour,
      text: fact
    }))
  );

  function paintCalculator() {
    const out = rootEl.querySelector('#lab-calc-grid');
    const err = rootEl.querySelector('#lab-calc-error');
    if (!out || !err) return;

    if (!Number.isFinite(weightKg) || weightKg < 1 || weightKg > 500 || !Number.isFinite(jumpCm) || jumpCm < 5 || jumpCm > 300) {
      err.textContent = 'Please enter a weight (1–500 kg) and vertical jump height (5–300 cm).';
      err.classList.remove('hidden');
      out.innerHTML = '';
      return;
    }
    err.classList.add('hidden');
    const maxWeight = calcLandingStats(weightKg, jumpCm, CELESTIAL_BODIES[0]).weightKg;

    out.innerHTML = CELESTIAL_BODIES.map((b) => {
      const s = calcLandingStats(weightKg, jumpCm, b);
      const pct = Math.min(100, Math.max(2, (s.weightKg / maxWeight) * 100));
      return `
        <article class="calc-card">
          <div class="comp-label"><strong><span class="swatch" style="background:${b.colour}"></span> ${b.name}</strong><span>${b.gravity} m/s²</span></div>
          <div class="calc-nums">
            <div><small>Weight</small><strong>${s.weightKg.toFixed(1)} kg</strong></div>
            <div><small>Jump</small><strong>${s.jumpMeters >= 1 ? `${s.jumpMeters.toFixed(2)} m` : `${s.jumpCm.toFixed(0)} cm`}</strong></div>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${b.colour}"></div></div>
        </article>`;
    }).join('');
  }

  function paintMissions() {
    const list = rootEl.querySelector('#lab-mission-list');
    if (!list) return;
    const filtered = allMissions.filter((m) => agencyFilter === 'ALL' || m.agency === agencyFilter);
    list.innerHTML = filtered.length
      ? filtered
          .map(
            (m) => `
          <article class="timeline-item">
            <span class="timeline-year">${m.year}</span>
            <div class="timeline-body">
              <div class="comp-label">
                <strong>${m.name}</strong>
                <span class="agency-badge agency-${m.agency.toLowerCase()}">${m.agency}</span>
              </div>
              <p>${m.summary}</p>
              <button type="button" class="link-btn" data-inspect="${m.bodyId}">Target: ${m.bodyName} →</button>
            </div>
          </article>`
          )
          .join('')
      : `<div class="empty-state">No missions match agency filter “${agencyFilter}”.</div>`;

    list.querySelectorAll('[data-inspect]').forEach((btn) =>
      btn.addEventListener('click', () => onInspect(btn.dataset.inspect))
    );
  }

  function paintFacts() {
    const grid = rootEl.querySelector('#lab-facts-grid');
    if (!grid) return;
    const saved = getBookmarks();
    const q = searchQuery.trim().toLowerCase();
    const filtered = allFacts.filter((f) => {
      if (onlyBookmarked && !saved.includes(f.key)) return false;
      if (!q) return true;
      return f.text.toLowerCase().includes(q) || f.bodyName.toLowerCase().includes(q) || f.type.toLowerCase().includes(q);
    });

    grid.innerHTML = filtered.length
      ? filtered
          .map((f) => {
            const bm = saved.includes(f.key);
            return `
              <article class="fact-card">
                <div class="comp-label">
                  <span class="fact-body-tag"><span class="swatch" style="background:${f.colour}"></span> ${f.bodyName}</span>
                  <button type="button" class="chip-btn ${bm ? 'active' : ''}" data-bm="${f.key}" aria-pressed="${bm}">${bm ? '★ Saved' : '☆ Save'}</button>
                </div>
                <p>${f.text}</p>
              </article>`;
          })
          .join('')
      : `<div class="empty-state">No facts match your search${onlyBookmarked ? ' among saved bookmarks' : ''}. Try clearing the filter.</div>`;

    grid.querySelectorAll('[data-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBookmark(btn.dataset.bm);
        paintFacts();
      });
    });
  }

  rootEl.innerHTML = `
    <div class="section-head">
      <div>
        <p class="eyebrow">Stretch Goals &amp; Discovery</p>
        <h2>Gravity Lab, Missions &amp; Facts</h2>
        <p class="section-sub">Explore what you would weigh on every world, filter historic ISRO/NASA/ESA missions, and bookmark favorite NASA facts.</p>
      </div>
    </div>

    <article class="glass-card">
      <h3>“What If You Landed On…?” Weight &amp; Jump Calculator</h3>
      <form class="calc-form" id="lab-calc-form" novalidate>
        <label>
          <span>Earth Weight (kg)</span>
          <input id="lab-weight" type="number" min="1" max="500" value="${weightKg}" />
        </label>
        <label>
          <span>Earth Jump Height (cm)</span>
          <input id="lab-jump" type="number" min="5" max="300" value="${jumpCm}" />
        </label>
      </form>
      <p id="lab-calc-error" class="error-banner hidden" role="alert"></p>
      <div id="lab-calc-grid" class="calc-grid"></div>
    </article>

    <article class="glass-card">
      <div class="card-top-bar">
        <h3>Space Mission Timeline</h3>
        <div class="preset-row" role="group" aria-label="Filter missions by agency">
          ${['ALL', 'ISRO', 'NASA', 'ESA', 'JAXA'].map((a) => `<button type="button" class="chip-btn ${a === 'ALL' ? 'active' : ''}" data-agency="${a}">${a}</button>`).join('')}
        </div>
      </div>
      <div id="lab-mission-list" class="timeline-list"></div>
    </article>

    <article class="glass-card">
      <div class="card-top-bar">
        <h3>Searchable Space Fact Cards</h3>
        <div class="fact-controls">
          <input id="fact-search" type="search" placeholder="Search facts (e.g. Olympus, ice, ISRO)…" aria-label="Search space facts" />
          <button type="button" class="chip-btn" id="btn-only-bookmarks" aria-pressed="false">★ Saved Only</button>
        </div>
      </div>
      <div id="lab-facts-grid" class="facts-grid"></div>
    </article>
  `;

  rootEl.querySelector('#lab-weight')?.addEventListener('input', (e) => {
    weightKg = Number(e.target.value);
    paintCalculator();
  });
  rootEl.querySelector('#lab-jump')?.addEventListener('input', (e) => {
    jumpCm = Number(e.target.value);
    paintCalculator();
  });
  rootEl.querySelectorAll('[data-agency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      agencyFilter = btn.dataset.agency;
      rootEl.querySelectorAll('[data-agency]').forEach((x) => x.classList.toggle('active', x === btn));
      paintMissions();
    });
  });
  rootEl.querySelector('#fact-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    paintFacts();
  });
  rootEl.querySelector('#btn-only-bookmarks')?.addEventListener('click', (e) => {
    onlyBookmarked = !onlyBookmarked;
    e.currentTarget.classList.toggle('active', onlyBookmarked);
    e.currentTarget.setAttribute('aria-pressed', String(onlyBookmarked));
    paintFacts();
  });

  paintCalculator();
  paintMissions();
  paintFacts();
}

// --- js/compare.js ---
/**
 * Planet Comparison Module — Select up to 4 celestial bodies side by side.
 * Shows proportional diameter circles with explicit "1 px = X km" scale,
 * linear vs compressed distance-from-Sun bar, and full metric bars/table.
 */
class CompareController {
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

// --- js/quiz.js ---
/**
 * Dynamic Dataset-Driven Space Quiz Engine.
 * Every MCQ and explanation is generated directly from js/planets.js so it is
 * impossible to ask about facts or numbers missing from the dataset.
 * Includes an interactive "Order the Planets from the Sun" challenge.
 */


function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestionBank() {
  const planets = getOrderedPlanets();
  const byMax = (fn) => [...planets].sort((a, b) => fn(b) - fn(a))[0];
  const byMin = (fn) => [...planets].sort((a, b) => fn(a) - fn(b))[0];

  const makeOptions = (correct, pool = planets) => {
    const distractors = shuffle(pool.filter((b) => b.id !== correct.id)).slice(0, 3);
    const all = shuffle([correct, ...distractors]);
    return {
      options: all.map((b) => b.name),
      answerIndex: all.findIndex((b) => b.id === correct.id)
    };
  };

  const bank = [];

  // 1. Most moons
  const mostMoons = byMax((p) => p.moonsCount);
  bank.push({
    category: 'Moons',
    prompt: 'Which planet in our Solar System currently has the most confirmed moons?',
    ...makeOptions(mostMoons),
    explanation: `${mostMoons.name} leads with ${mostMoons.moonsCount} confirmed moons (including ${mostMoons.notableMoons.slice(0, 2).join(' and ')}).`
  });

  // 2. Hottest planet
  const hottest = byMax((p) => p.meanTempC);
  bank.push({
    category: 'Temperature',
    prompt: 'Which planet has the highest mean surface temperature?',
    ...makeOptions(hottest),
    explanation: `${hottest.name} averages ${hottest.meanTempC} °C due to its runaway CO₂ greenhouse atmosphere—hotter even than Mercury!`
  });

  // 3. Coldest mean temp
  const coldest = byMin((p) => p.meanTempC);
  bank.push({
    category: 'Temperature',
    prompt: 'Which planet has the coldest mean cloud-top temperature in our dataset?',
    ...makeOptions(coldest),
    explanation: `${coldest.name} averages ${coldest.meanTempC} °C, orbiting at ${coldest.distanceAU} AU from the Sun.`
  });

  // 4. Largest planet
  const largest = byMax((p) => p.diameterKm);
  bank.push({
    category: 'Scale',
    prompt: 'Which planet has the largest equatorial diameter?',
    ...makeOptions(largest),
    explanation: `${largest.name} spans ${largest.diameterKm.toLocaleString()} km across—over ${(largest.diameterKm / 12742).toFixed(1)}× Earth’s diameter.`
  });

  // 5. Smallest planet
  const smallest = byMin((p) => p.diameterKm);
  bank.push({
    category: 'Scale',
    prompt: 'Which is the smallest planet in the Solar System?',
    ...makeOptions(smallest),
    explanation: `${smallest.name} measures ${smallest.diameterKm.toLocaleString()} km in diameter—smaller than Earth by more than half.`
  });

  // 6. Densest planet
  const densest = byMax((p) => p.densityGcm3);
  bank.push({
    category: 'Physics',
    prompt: 'Which planet is the densest in the entire Solar System?',
    ...makeOptions(densest),
    explanation: `${densest.name} has a mean density of ${densest.densityGcm3} g/cm³, highest of all eight planets.`
  });

  // 7. Lowest density
  const leastDense = byMin((p) => p.densityGcm3);
  bank.push({
    category: 'Physics',
    prompt: 'Which planet has a lower average density than liquid water (1.0 g/cm³)?',
    ...makeOptions(leastDense),
    explanation: `${leastDense.name} has a mean density of just ${leastDense.densityGcm3} g/cm³.`
  });

  // 8. Fastest orbital speed
  const fastestOrbit = byMax((p) => p.orbitalVelocityKms);
  bank.push({
    category: 'Orbits',
    prompt: 'Which planet travels fastest along its orbit around the Sun?',
    ...makeOptions(fastestOrbit),
    explanation: `${fastestOrbit.name} orbits at ${fastestOrbit.orbitalVelocityKms} km/s, completing one year in ${fastestOrbit.orbitalPeriodDays} days.`
  });

  // 9. Longest year
  const longestYear = byMax((p) => p.orbitalPeriodDays);
  bank.push({
    category: 'Orbits',
    prompt: 'Which planet takes the longest time to finish one orbit around the Sun?',
    ...makeOptions(longestYear),
    explanation: `${longestYear.name} takes ${longestYear.orbitalPeriodLabel} (${longestYear.orbitalPeriodDays.toLocaleString()} days)—about 164.8× Earth’s year.`
  });

  // 10. Shortest day (fastest spin)
  const fastestSpin = byMin((p) => Math.abs(p.dayLengthHours));
  bank.push({
    category: 'Rotation',
    prompt: 'Which planet has the shortest day (fastest axial rotation)?',
    ...makeOptions(fastestSpin),
    explanation: `${fastestSpin.name} completes a full rotation in just ${fastestSpin.dayLengthLabel}.`
  });

  // 11. Highest gravity
  const highestGravity = byMax((p) => p.gravity);
  bank.push({
    category: 'Gravity',
    prompt: 'On which planet would you feel the strongest surface gravity?',
    ...makeOptions(highestGravity),
    explanation: `${highestGravity.name} has a gravity of ${highestGravity.gravity} m/s² (${(highestGravity.gravity / 9.81).toFixed(2)}× Earth).`
  });

  // 12. Extreme sideways tilt
  const sideways = planets.find((p) => p.id === 'uranus');
  bank.push({
    category: 'Rotation',
    prompt: 'Which planet orbits essentially on its side with an axial tilt of 97.77°?',
    ...makeOptions(sideways),
    explanation: `${sideways.name} is tilted at ${sideways.axialTiltDeg}°, causing 42-year polar seasons.`
  });

  // 13. ISRO mission question from dataset
  const mars = planets.find((p) => p.id === 'mars');
  bank.push({
    category: 'Missions',
    prompt: 'Which planet was visited by ISRO’s Mangalyaan (MOM) mission on its first attempt?',
    ...makeOptions(mars),
    explanation: `ISRO launched Mangalyaan (MOM) in 2013 to study ${mars.name}’s atmosphere and surface.`
  });

  // 14. Moon / Chandrayaan question from all bodies
  const moon = CELESTIAL_BODIES.find((b) => b.id === 'moon');
  bank.push({
    category: 'Missions',
    prompt: 'Where did ISRO’s Chandrayaan-3 achieve humanity’s first south-pole soft landing?',
    ...makeOptions(moon, CELESTIAL_BODIES),
    explanation: `Chandrayaan-3 (2023) landed near the south pole of the ${moon.name}, where gravity is only ${moon.gravity} m/s².`
  });

  // 15. Solar Observatory
  const sun = CELESTIAL_BODIES.find((b) => b.id === 'sun');
  bank.push({
    category: 'Missions',
    prompt: 'Which celestial body is studied by both ISRO’s Aditya-L1 and NASA’s Parker Solar Probe?',
    ...makeOptions(sun, CELESTIAL_BODIES),
    explanation: `Both Aditya-L1 and Parker Solar Probe study the ${sun.name}’s corona and solar wind.`
  });

  return bank;
}
class QuizController {
  constructor(rootEl) {
    this.root = rootEl;
    this.questionCount = 10;
    this.mode = 'menu'; // 'menu' | 'running' | 'order' | 'done'
    this.questions = [];
    this.current = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreakInRun = 0;
    this.answered = false;
    this.history = [];
    this.orderItems = [];
    this.orderChecked = false;
  }

  startQuiz(count) {
    this.questionCount = count;
    this.questions = shuffle(buildQuestionBank()).slice(0, count);
    this.current = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreakInRun = 0;
    this.answered = false;
    this.history = [];
    this.mode = 'running';
    this.render();
  }

  startOrderChallenge() {
    this.orderItems = shuffle(getOrderedPlanets().map((p) => p.id));
    this.orderChecked = false;
    this.mode = 'order';
    this.render();
  }

  moveOrderItem(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= this.orderItems.length) return;
    [this.orderItems[index], this.orderItems[target]] = [this.orderItems[target], this.orderItems[index]];
    this.orderChecked = false;
    this.render();
  }

  answerQuestion(optionIdx) {
    if (this.answered || this.mode !== 'running') return;
    this.answered = true;
    const q = this.questions[this.current];
    const correct = optionIdx === q.answerIndex;
    if (correct) {
      this.score += 1;
      this.streak += 1;
      this.bestStreakInRun = Math.max(this.bestStreakInRun, this.streak);
    } else {
      this.streak = 0;
    }
    this.history.push({
      prompt: q.prompt,
      picked: q.options[optionIdx],
      correctAns: q.options[q.answerIndex],
      correct,
      explanation: q.explanation
    });
    this.render();
  }

  nextQuestion() {
    if (this.current + 1 < this.questions.length) {
      this.current += 1;
      this.answered = false;
      this.render();
    } else {
      recordQuizResult(this.score, this.questions.length, this.bestStreakInRun);
      this.mode = 'done';
      this.render();
    }
  }

  handleKey(e) {
    if (this.mode !== 'running') return;
    if (!this.answered && ['1', '2', '3', '4'].includes(e.key)) {
      this.answerQuestion(Number(e.key) - 1);
    } else if (this.answered && e.key === 'Enter') {
      e.preventDefault();
      this.nextQuestion();
    }
  }

  render() {
    const stats = getQuizStats();
    const overallAcc = stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;

    if (this.mode === 'menu') {
      this.root.innerHTML = `
        <div class="section-head">
          <div>
            <p class="eyebrow">Dataset-Driven Challenge</p>
            <h2>Space Quiz</h2>
            <p class="section-sub">Every question and explanation is generated dynamically from <code>js/planets.js</code>—guaranteeing 100% accuracy with the facts shown in this app.</p>
          </div>
        </div>

        <div class="stats-strip">
          <div class="stat-box"><span>Best Score</span><strong>${stats.bestPct}%</strong></div>
          <div class="stat-box"><span>Best Streak</span><strong>${stats.bestStreak}</strong></div>
          <div class="stat-box"><span>Quizzes Taken</span><strong>${stats.attempts}</strong></div>
          <div class="stat-box"><span>Overall Accuracy</span><strong>${overallAcc}%</strong></div>
        </div>

        <div class="quiz-mode-grid">
          <article class="glass-card quiz-card">
            <h3>Astronomy MCQ Quiz</h3>
            <p class="muted-text">Randomized questions covering moons, temperature, gravity, orbits, density, tilt, and ISRO/NASA/ESA missions. Shortcuts: keys <code>1–4</code> and <code>Enter</code>.</p>
            <div class="preset-row">
              <button type="button" class="btn-primary" data-start="5">5 Questions</button>
              <button type="button" class="btn-primary" data-start="10">10 Questions</button>
              <button type="button" class="btn-secondary" data-start="15">Full 15</button>
            </div>
          </article>

          <article class="glass-card quiz-card">
            <h3>Order the Planets Challenge</h3>
            <p class="muted-text">Arrange all eight planets from closest to the Sun (1st) to farthest (8th) using accessible arrow controls—works cleanly on keyboard and mobile.</p>
            <button type="button" class="btn-secondary" id="btn-order-challenge">Start Order Challenge</button>
          </article>
        </div>
      `;
      this.root.querySelectorAll('[data-start]').forEach((b) =>
        b.addEventListener('click', () => this.startQuiz(Number(b.dataset.start)))
      );
      this.root.querySelector('#btn-order-challenge')?.addEventListener('click', () => this.startOrderChallenge());
      return;
    }

    if (this.mode === 'order') {
      const correctOrder = getOrderedPlanets().map((p) => p.id);
      const planetsById = Object.fromEntries(getOrderedPlanets().map((p) => [p.id, p]));
      const correctCount = this.orderItems.filter((id, i) => id === correctOrder[i]).length;

      this.root.innerHTML = `
        <div class="section-head">
          <div>
            <p class="eyebrow">Interactive Mini-Game</p>
            <h2>Order the Planets from the Sun</h2>
            <p class="section-sub">Place the <strong>closest</strong> planet at #1 and the <strong>farthest</strong> at #8.</p>
          </div>
          <button type="button" class="btn-secondary" id="btn-quiz-home">← Back to Quiz Menu</button>
        </div>

        <article class="glass-card">
          <ol class="order-list">
            ${this.orderItems
              .map((id, i) => {
                const p = planetsById[id];
                const isRight = this.orderChecked && id === correctOrder[i];
                const isWrong = this.orderChecked && id !== correctOrder[i];
                return `
                  <li class="order-item ${isRight ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''}">
                    <span class="order-rank">${i + 1}</span>
                    <span class="swatch" style="background:${p.colour}"></span>
                    <span class="order-name">${p.name}${this.orderChecked ? ` <small>(${p.distanceAU} AU)</small>` : ''}</span>
                    <div class="order-actions">
                      <button type="button" class="icon-btn" data-move="${i}" data-dir="-1" aria-label="Move ${p.name} up" ${i === 0 ? 'disabled' : ''}>↑</button>
                      <button type="button" class="icon-btn" data-move="${i}" data-dir="1" aria-label="Move ${p.name} down" ${i === this.orderItems.length - 1 ? 'disabled' : ''}>↓</button>
                    </div>
                  </li>`;
              })
              .join('')}
          </ol>

          <div class="quiz-actions-row">
            <button type="button" class="btn-primary" id="btn-check-order">Check Order</button>
            <button type="button" class="btn-secondary" id="btn-reshuffle-order">Shuffle Again</button>
          </div>
          ${
            this.orderChecked
              ? `<p class="feedback-banner ${correctCount === 8 ? 'good' : 'warn'}" role="status">${
                  correctCount === 8
                    ? 'Perfect 8 / 8! Every planet is in exact orbital order from the Sun.'
                    : `${correctCount} / 8 in the right slot. Green items are correct—try adjusting the red ones!`
                }</p>`
              : ''
          }
        </article>
      `;

      this.root.querySelector('#btn-quiz-home')?.addEventListener('click', () => {
        this.mode = 'menu';
        this.render();
      });
      this.root.querySelectorAll('[data-move]').forEach((btn) => {
        btn.addEventListener('click', () => this.moveOrderItem(Number(btn.dataset.move), Number(btn.dataset.dir)));
      });
      this.root.querySelector('#btn-check-order')?.addEventListener('click', () => {
        this.orderChecked = true;
        if (correctCount === 8) recordQuizResult(8, 8, 8);
        this.render();
      });
      this.root.querySelector('#btn-reshuffle-order')?.addEventListener('click', () => this.startOrderChallenge());
      return;
    }

    if (this.mode === 'done') {
      const pct = Math.round((this.score / this.questions.length) * 100);
      const circ = 2 * Math.PI * 52;
      const offset = circ * (1 - pct / 100);
      const grade = pct >= 90 ? 'Astrophysicist!' : pct >= 70 ? 'Mission Specialist' : pct >= 50 ? 'Cadet Explorer' : 'Keep Exploring!';

      this.root.innerHTML = `
        <article class="glass-card quiz-result-card">
          <svg class="score-ring" viewBox="0 0 128 128" width="128" height="128" aria-label="Score ${pct} percent">
            <circle cx="64" cy="64" r="52" class="ring-bg"/>
            <circle cx="64" cy="64" r="52" class="ring-fg" style="stroke-dasharray:${circ.toFixed(1)};stroke-dashoffset:${offset.toFixed(1)}"/>
            <text x="64" y="69" text-anchor="middle" class="ring-text">${pct}%</text>
          </svg>
          <h2>${grade}</h2>
          <p class="section-sub">You scored <strong>${this.score} / ${this.questions.length}</strong> · Best streak this run: <strong>${this.bestStreakInRun}</strong>. Saved to LocalStorage!</p>
          <div class="quiz-actions-row">
            <button type="button" class="btn-primary" id="btn-retry-quiz">Play Again</button>
            <button type="button" class="btn-secondary" id="btn-quiz-menu">Quiz Menu</button>
          </div>
        </article>

        <article class="glass-card">
          <h3>Answer Review</h3>
          <div class="review-list">
            ${this.history
              .map(
                (h, i) => `
              <div class="review-item ${h.correct ? 'is-correct' : 'is-wrong'}">
                <div class="review-q"><strong>Q${i + 1}.</strong> ${h.prompt}</div>
                <div class="review-meta">${h.correct ? `✓ ${h.picked}` : `✕ Your answer: ${h.picked} · Correct: ${h.correctAns}`}</div>
                <p>${h.explanation}</p>
              </div>`
              )
              .join('')}
          </div>
        </article>
      `;
      this.root.querySelector('#btn-retry-quiz')?.addEventListener('click', () => this.startQuiz(this.questionCount));
      this.root.querySelector('#btn-quiz-menu')?.addEventListener('click', () => {
        this.mode = 'menu';
        this.render();
      });
      return;
    }

    // Running MCQ
    const q = this.questions[this.current];
    const progressPct = ((this.current + (this.answered ? 1 : 0)) / this.questions.length) * 100;
    const lastPick = this.answered ? this.history[this.history.length - 1] : null;

    this.root.innerHTML = `
      <div class="section-head">
        <div>
          <p class="eyebrow">${q.category} · Question ${this.current + 1} of ${this.questions.length}</p>
          <h2>Space Quiz</h2>
        </div>
        <div class="quiz-live-meta">
          <span>Score: <strong>${this.score}</strong></span>
          <span>Streak: <strong>${this.streak}</strong></span>
          <button type="button" class="btn-secondary" id="btn-quit-quiz">Exit</button>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:${progressPct}%"></div></div>

      <article class="glass-card quiz-active-card">
        <h3 class="quiz-prompt">${q.prompt}</h3>
        <div class="quiz-options">
          ${q.options
            .map((opt, idx) => {
              let cls = 'quiz-option';
              if (this.answered) {
                if (idx === q.answerIndex) cls += ' is-correct';
                else if (lastPick && opt === lastPick.picked) cls += ' is-wrong';
              }
              return `
                <button type="button" class="${cls}" data-opt="${idx}" ${this.answered ? 'disabled' : ''}>
                  <span class="opt-key">${idx + 1}</span>
                  <span>${opt}</span>
                </button>`;
            })
            .join('')}
        </div>

        ${
          this.answered
            ? `
          <div class="feedback-banner ${lastPick.correct ? 'good' : 'warn'}" role="status" aria-live="polite">
            <strong>${lastPick.correct ? 'Correct!' : `Not quite — the answer is ${lastPick.correctAns}.`}</strong>
            <p>${q.explanation}</p>
          </div>
          <div class="quiz-actions-row">
            <button type="button" class="btn-primary" id="btn-next-q">${this.current + 1 < this.questions.length ? 'Next Question →' : 'See Final Score'}</button>
          </div>`
            : ''
        }
      </article>
    `;

    this.root.querySelectorAll('[data-opt]').forEach((btn) =>
      btn.addEventListener('click', () => this.answerQuestion(Number(btn.dataset.opt)))
    );
    this.root.querySelector('#btn-next-q')?.addEventListener('click', () => this.nextQuestion());
    this.root.querySelector('#btn-quit-quiz')?.addEventListener('click', () => {
      this.mode = 'menu';
      this.render();
    });
  }
}

// --- js/app.js ---
/**
 * Solar System Explorer — Main Entry Point (Pure HTML5 / CSS3 / 2D Canvas / Vanilla ES6)
 * Zero external libraries. Zero build step.
 * Student: GURUPRASATH A M (25BCS217) | KG College of Arts and Science | Sem III
 */






const SPEED_STEPS = [0.5, 1, 10, 100, 500];
const TOUR_INTERVAL_MS = 6500;
const savedPrefs = getPrefs();

// Only auto-default to vertical Journey on narrow phone widths (≤ 520px),
// so laptops, tablets, and split-screen browsers always open on the orbiting Solar System!
const isPhoneScreen = window.innerWidth <= 520;

const state = {
  route: 'system', // 'system' | 'compare' | 'quiz' | 'lab' | 'about'
  speed: SPEED_STEPS.includes(savedPrefs.speed) ? savedPrefs.speed : 1,
  paused: Boolean(savedPrefs.paused),
  scaleMode: savedPrefs.scaleMode === 'realistic' ? 'realistic' : 'compressed',
  tiltMode: ['tilted', 'high', 'topdown'].includes(savedPrefs.tiltMode) ? savedPrefs.tiltMode : 'tilted',
  showOrbits: savedPrefs.showOrbits !== false,
  showLabels: savedPrefs.showLabels !== false,
  showMoons: savedPrefs.showMoons !== false,
  theme: savedPrefs.theme === 'day-sky' ? 'day-sky' : 'dark',
  journeyMode: isPhoneScreen,
  selectedId: null,
  tourActive: false,
  tourIndex: 0
};

let tourTimer = null;

// Core DOM elements
const canvas = document.getElementById('starfield-canvas');
const systemViewport = document.getElementById('system-viewport');
const journeyContainer = document.getElementById('journey-view');
const detailPanel = document.getElementById('detail-panel');
const tourBanner = document.getElementById('tour-banner');
const scaleReadout = document.getElementById('scale-readout');
const fpsBadge = document.getElementById('fps-badge');
const backOverviewBtn = document.getElementById('btn-back-overview');
const zoomSlider = document.getElementById('zoom-slider');
const zoomReadout = document.getElementById('zoom-readout');
const heroBadge = document.getElementById('hero-intro-pill');

// Pure 2D Canvas Solar System Engine with smooth video-like fly-in camera
const engine = new SolarCanvasEngine(canvas, {
  onFps: (fps) => {
    if (fpsBadge) fpsBadge.textContent = `${fps} FPS`;
  },
  onSelect: (id) => {
    stopTour();
    selectBody(id);
  },
  onBackgroundReset: () => returnToOrbitOverview(),
  onZoomChange: (zoom) => syncZoomUI(zoom)
});

// Sub-page Controllers
const compareCtrl = new CompareController(document.getElementById('compare-root'), {
  renderGlobeHtml,
  onInspectBody: (id) => {
    state.journeyMode = false;
    switchRoute('system', { resetView: false });
    selectBody(id);
  }
});
const quizCtrl = new QuizController(document.getElementById('quiz-root'));

function syncZoomUI(zoom = engine.targetCam.zoom) {
  const pct = Math.round(zoom * 100);
  if (zoomReadout) zoomReadout.textContent = `${pct}%`;
  if (zoomSlider) zoomSlider.value = String(Math.min(600, Math.max(25, pct)));
  if (scaleReadout) scaleReadout.textContent = engine.getScaleReadout();

  const isMoved =
    state.selectedId !== null ||
    engine.manualPan ||
    Math.abs(zoom - engine.getDefaultZoom()) > 0.06;
  backOverviewBtn?.classList.toggle('hidden', !isMoved);
  heroBadge?.classList.toggle('hidden', state.selectedId !== null || state.journeyMode);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  engine.setConfig({ theme: state.theme });
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = state.theme === 'dark' ? 'Day Sky' : 'Deep Space';
}

function syncEngine() {
  engine.setConfig({
    paused: state.paused,
    speed: state.speed,
    scaleMode: state.scaleMode,
    tiltMode: state.tiltMode,
    showOrbits: state.showOrbits,
    showLabels: state.showLabels,
    showMoons: state.showMoons,
    theme: state.theme,
    active: state.route === 'system' && !state.journeyMode
  });
  syncZoomUI();
}

function syncToolbarLabels() {
  const playBtn = document.getElementById('btn-play');
  if (playBtn) {
    playBtn.textContent = state.paused ? '▶ Play' : '⏸ Pause';
    playBtn.classList.toggle('active', !state.paused);
    playBtn.setAttribute('aria-pressed', String(!state.paused));
  }
  const speedBtn = document.getElementById('btn-speed');
  if (speedBtn) speedBtn.textContent = `Speed: ${state.speed}×`;

  const scaleBtn = document.getElementById('btn-scale');
  if (scaleBtn) {
    scaleBtn.textContent = state.scaleMode === 'realistic' ? 'Scale: Realistic AU' : 'Scale: Compressed';
    scaleBtn.classList.toggle('active', state.scaleMode === 'realistic');
  }

  const tiltBtn = document.getElementById('btn-tilt');
  if (tiltBtn) {
    const labelMap = { tilted: 'Angle: Low 3D', high: 'Angle: Mid 3D', topdown: 'Angle: Top-Down' };
    tiltBtn.textContent = labelMap[state.tiltMode] || 'Angle: Low 3D';
    tiltBtn.classList.toggle('active', state.tiltMode !== 'tilted');
  }

  const orbBtn = document.getElementById('btn-orbits');
  if (orbBtn) {
    orbBtn.classList.toggle('active', state.showOrbits);
    orbBtn.setAttribute('aria-pressed', String(state.showOrbits));
  }
  const lblBtn = document.getElementById('btn-labels');
  if (lblBtn) {
    lblBtn.classList.toggle('active', state.showLabels);
    lblBtn.setAttribute('aria-pressed', String(state.showLabels));
  }
  const moonBtn = document.getElementById('btn-moons');
  if (moonBtn) {
    moonBtn.classList.toggle('active', state.showMoons);
    moonBtn.setAttribute('aria-pressed', String(state.showMoons));
  }

  const journeyBtn = document.getElementById('btn-journey');
  if (journeyBtn) {
    journeyBtn.classList.toggle('active', state.journeyMode);
    journeyBtn.textContent = state.journeyMode ? 'Orbit Map' : 'Journey View';
  }

  const tourBtn = document.getElementById('btn-tour');
  if (tourBtn) {
    tourBtn.classList.toggle('is-touring', state.tourActive);
    tourBtn.textContent = state.tourActive ? 'Stop Tour' : 'Guided Tour';
  }

  document.querySelectorAll('#quick-jump-bar [data-jump]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.jump === state.selectedId);
  });
}

function buildQuickJumpBar() {
  const bar = document.getElementById('quick-jump-bar');
  if (!bar) return;
  bar.innerHTML = CELESTIAL_BODIES.map(
    (b) => `
    <button type="button" class="jump-pill" data-jump="${b.id}">
      <span class="swatch" style="background:${b.colour}"></span>
      <span>${b.name}</span>
    </button>`
  ).join('');
  bar.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTour();
      if (state.route !== 'system' || state.journeyMode) {
        state.journeyMode = false;
        switchRoute('system', { resetView: false });
      }
      selectBody(btn.dataset.jump);
    });
  });
}

function renderJourney() {
  renderJourneyView(journeyContainer, {
    visitedIds: getVisitedIds(),
    onBackToSystem: () => returnToOrbitOverview(),
    onSelect: (id) => {
      stopTour();
      selectBody(id);
    }
  });
}

function selectBody(id) {
  const body = getBodyById(id);
  if (!body) return;
  state.selectedId = id;
  markVisited(id);
  document.body.classList.add('panel-open');

  // Smooth cinema fly-in zoom directly onto the Sun or any planet!
  if (state.route === 'system' && !state.journeyMode) {
    engine.focusBody(id);
  }

  renderDetailPanel(detailPanel, body, {
    onClose: () => returnToOrbitOverview(),
    onSelect: (nextId) => {
      stopTour();
      selectBody(nextId);
    },
    onCompareAdd: (cmpId) => {
      closeDetail();
      compareCtrl.addBody(cmpId);
      switchRoute('compare');
    },
    onCycle: (dir) => {
      stopTour();
      cycleBody(dir);
    }
  });

  detailPanel.classList.add('open');
  detailPanel.setAttribute('aria-hidden', 'false');
  syncToolbarLabels();
  syncEngine();
  if (state.journeyMode) renderJourney();
}

function closeDetail() {
  state.selectedId = null;
  document.body.classList.remove('panel-open');
  detailPanel.classList.remove('open');
  detailPanel.setAttribute('aria-hidden', 'true');
  syncToolbarLabels();
  syncEngine();
}

function returnToOrbitOverview() {
  stopTour();
  state.journeyMode = false;
  state.selectedId = null;
  document.body.classList.remove('panel-open');
  detailPanel.classList.remove('open');
  detailPanel.setAttribute('aria-hidden', 'true');
  engine.resetView();
  if (state.route !== 'system') {
    switchRoute('system', { resetView: false });
  } else {
    systemViewport.classList.remove('hidden');
    journeyContainer.classList.add('hidden');
    syncToolbarLabels();
    syncEngine();
  }
}

function cycleBody(dir) {
  const idx = state.selectedId ? CELESTIAL_BODIES.findIndex((b) => b.id === state.selectedId) : -1;
  const next = (idx + dir + CELESTIAL_BODIES.length) % CELESTIAL_BODIES.length;
  selectBody(CELESTIAL_BODIES[next].id);
}

function switchRoute(route, { resetView = true } = {}) {
  state.route = route;
  document.querySelectorAll('[data-view]').forEach((sec) => {
    sec.classList.toggle('is-active', sec.dataset.view === route);
  });
  document.querySelectorAll('#main-nav [data-route]').forEach((btn) => {
    const active = btn.dataset.route === route;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
  });

  if (route === 'system') {
    if (resetView) {
      state.journeyMode = false;
      state.selectedId = null;
      document.body.classList.remove('panel-open');
      detailPanel.classList.remove('open');
      detailPanel.setAttribute('aria-hidden', 'true');
      engine.resetView();
    }
    systemViewport.classList.toggle('hidden', state.journeyMode);
    journeyContainer.classList.toggle('hidden', !state.journeyMode);
    if (state.journeyMode) renderJourney();
  } else {
    if (route === 'compare') compareCtrl.render();
    if (route === 'quiz') quizCtrl.render();
    if (route === 'lab') renderLabView(document.getElementById('lab-root'), { onInspect: selectBody });
  }
  syncToolbarLabels();
  syncEngine();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startTour() {
  state.tourActive = true;
  state.tourIndex = 0;
  if (state.route !== 'system' || state.journeyMode) {
    state.journeyMode = false;
    switchRoute('system', { resetView: false });
  }
  syncToolbarLabels();
  showTourStep(0);
  tourTimer = window.setInterval(() => {
    state.tourIndex = (state.tourIndex + 1) % CELESTIAL_BODIES.length;
    showTourStep(state.tourIndex);
  }, TOUR_INTERVAL_MS);
}

function showTourStep(idx) {
  const body = CELESTIAL_BODIES[idx];
  selectBody(body.id);
  tourBanner.classList.remove('hidden');
  tourBanner.innerHTML = `
    <div class="tour-head">
      <span class="type-pill">Guided Tour · ${idx + 1} / ${CELESTIAL_BODIES.length}</span>
      <div class="tour-btns">
        <button type="button" class="chip-btn" id="tour-prev">‹ Prev</button>
        <button type="button" class="chip-btn" id="tour-next">Next ›</button>
        <button type="button" class="chip-btn" id="tour-stop">Stop</button>
      </div>
    </div>
    <p class="tour-text"><strong>${body.name}:</strong> ${body.narration}</p>
    <div class="tour-progress"><div style="width:${((idx + 1) / CELESTIAL_BODIES.length) * 100}%"></div></div>
  `;
  tourBanner.querySelector('#tour-prev')?.addEventListener('click', () => {
    state.tourIndex = (state.tourIndex - 1 + CELESTIAL_BODIES.length) % CELESTIAL_BODIES.length;
    showTourStep(state.tourIndex);
  });
  tourBanner.querySelector('#tour-next')?.addEventListener('click', () => {
    state.tourIndex = (state.tourIndex + 1) % CELESTIAL_BODIES.length;
    showTourStep(state.tourIndex);
  });
  tourBanner.querySelector('#tour-stop')?.addEventListener('click', stopTour);
}

function stopTour() {
  if (!state.tourActive && !tourTimer) return;
  state.tourActive = false;
  if (tourTimer) {
    window.clearInterval(tourTimer);
    tourTimer = null;
  }
  tourBanner.classList.add('hidden');
  syncToolbarLabels();
}

function bindEvents() {
  document.querySelectorAll('#main-nav [data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTour();
      if (btn.dataset.route === 'system') returnToOrbitOverview();
      else switchRoute(btn.dataset.route);
    });
  });

  backOverviewBtn?.addEventListener('click', () => returnToOrbitOverview());
  document.querySelectorAll('[data-back-system]').forEach((btn) => {
    btn.addEventListener('click', () => returnToOrbitOverview());
  });

  document.getElementById('btn-play')?.addEventListener('click', () => {
    state.paused = !state.paused;
    updatePrefs({ paused: state.paused });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-speed')?.addEventListener('click', () => {
    const idx = SPEED_STEPS.indexOf(state.speed);
    state.speed = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    state.paused = false;
    updatePrefs({ speed: state.speed, paused: false });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-scale')?.addEventListener('click', () => {
    state.scaleMode = state.scaleMode === 'compressed' ? 'realistic' : 'compressed';
    updatePrefs({ scaleMode: state.scaleMode });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-tilt')?.addEventListener('click', () => {
    const cycle = ['tilted', 'high', 'topdown'];
    state.tiltMode = cycle[(cycle.indexOf(state.tiltMode) + 1) % cycle.length];
    updatePrefs({ tiltMode: state.tiltMode });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-orbits')?.addEventListener('click', () => {
    state.showOrbits = !state.showOrbits;
    updatePrefs({ showOrbits: state.showOrbits });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-labels')?.addEventListener('click', () => {
    state.showLabels = !state.showLabels;
    updatePrefs({ showLabels: state.showLabels });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-moons')?.addEventListener('click', () => {
    state.showMoons = !state.showMoons;
    updatePrefs({ showMoons: state.showMoons });
    syncToolbarLabels();
    syncEngine();
  });

  document.getElementById('btn-journey')?.addEventListener('click', () => {
    stopTour();
    state.journeyMode = !state.journeyMode;
    syncToolbarLabels();
    switchRoute('system', { resetView: false });
  });

  document.getElementById('btn-tour')?.addEventListener('click', () => {
    if (state.tourActive) stopTour();
    else startTour();
  });

  document.getElementById('btn-theme')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'day-sky' : 'dark';
    updatePrefs({ theme: state.theme });
    applyTheme();
  });

  document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
    engine.setZoom(engine.targetCam.zoom * 1.28);
  });
  document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
    engine.setZoom(engine.targetCam.zoom / 1.28);
  });
  zoomSlider?.addEventListener('input', (e) => {
    engine.setZoom(Number(e.target.value) / 100);
  });
  document.getElementById('btn-reset')?.addEventListener('click', () => returnToOrbitOverview());

  // Mobile nav drawer toggle
  const menuBtn = document.getElementById('btn-mobile-menu');
  const mainNav = document.getElementById('main-nav');
  menuBtn?.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mainNav?.querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    })
  );

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (state.route === 'quiz') {
      quizCtrl.handleKey(e);
      if (e.key !== 'Escape') return;
    }

    if (e.key === 'Escape' || (e.key.toLowerCase() === 'r' && state.route === 'system')) {
      returnToOrbitOverview();
    } else if ((e.key === '+' || e.key === '=') && state.route === 'system' && !state.journeyMode) {
      engine.setZoom(engine.targetCam.zoom * 1.28);
    } else if ((e.key === '-' || e.key === '_') && state.route === 'system' && !state.journeyMode) {
      engine.setZoom(engine.targetCam.zoom / 1.28);
    } else if (e.key === ' ') {
      if (state.route === 'system' && !state.journeyMode) {
        e.preventDefault();
        document.getElementById('btn-play')?.click();
      }
    } else if (e.key === 'ArrowRight' && state.selectedId) {
      cycleBody(1);
    } else if (e.key === 'ArrowLeft' && state.selectedId) {
      cycleBody(-1);
    } else if (e.key.toLowerCase() === 'o' && state.route === 'system') {
      document.getElementById('btn-orbits')?.click();
    } else if (e.key.toLowerCase() === 'l' && state.route === 'system') {
      document.getElementById('btn-labels')?.click();
    }
  });
}

// Init
applyTheme();
buildQuickJumpBar();
syncToolbarLabels();
bindEvents();
switchRoute('system');
engine.start();

})();
