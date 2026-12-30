/**
 * Solar System Explorer — Single Source of Truth Dataset
 * Sources: NASA Planetary Fact Sheet, ISRO, ESA (public educational data).
 * Every screen (System View, Mobile Journey, Detail Panel, Compare, Quiz,
 * Tour, Gravity Lab, Mission Timeline) is driven directly from this module.
 */

export const BASE_EARTH_ORBIT_SECONDS = 16;

export const CELESTIAL_BODIES = [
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

export const EARTH = CELESTIAL_BODIES.find((b) => b.id === 'earth');

export function getBodyById(id) {
  return CELESTIAL_BODIES.find((b) => b.id === id) || null;
}

export function getOrderedPlanets() {
  return CELESTIAL_BODIES.filter((b) => b.isPlanet).sort((a, b) => a.order - b.order);
}

/**
 * Compressed distance scaling (square-root mapping) keeps all 8 orbits
 * readable on a single desktop viewport while preserving monotonic order.
 */
export function getCompressedOrbitPx(au, maxRadius = 350) {
  if (au <= 0) return 0;
  const maxAuSqrt = Math.sqrt(30.047);
  const minPx = 62;
  return minPx + (Math.sqrt(au) / maxAuSqrt) * (maxRadius - minPx);
}

/**
 * Realistic AU-proportional scaling (linear). Shows the true vastness between
 * the cramped inner rocky worlds and the distant outer giants.
 */
export function getRealisticOrbitPx(au, maxRadius = 1180) {
  if (au <= 0) return 0;
  const minSunClearance = 52;
  return minSunClearance + (au / 30.047) * (maxRadius - minSunClearance);
}

/**
 * Returns orbital period in seconds at the requested simulation speed multiplier.
 * Ratios strictly preserve NASA sidereal values (Neptune = 164.77x Earth = 684.1x Mercury).
 */
export function getOrbitDurationSeconds(body, speed = 1) {
  if (!body.orbitalPeriodDays || speed <= 0) return 0;
  return (body.orbitalPeriodDays / 365.25) * BASE_EARTH_ORBIT_SECONDS / speed;
}

/**
 * "What if you landed on..." calculator using surface gravity ratio vs Earth.
 */
export function calcLandingStats(earthWeightKg, earthJumpCm, body) {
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
