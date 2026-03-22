// ─────────────────────────────────────────────────────────────────────────────
// Relativistic Physics Engine
// Based on Einstein's Special Relativity (1905)
// ─────────────────────────────────────────────────────────────────────────────

export const C = 299_792_458 // m/s
export const LIGHT_YEAR_KM = 9.461e12 // km
export const HUMAN_GENERATION_YEARS = 25

// ─── Lorentz Factor ───────────────────────────────────────────────────────────
// γ = 1 / √(1 - β²)
export function lorentzFactor(beta: number): number {
  const b = Math.min(beta, 0.9999999)
  return 1 / Math.sqrt(1 - b * b)
}

// ─── Time Dilation ────────────────────────────────────────────────────────────
// Δt_earth = Δτ_ship × γ
export function earthTimeFromShipTime(shipYears: number, beta: number): number {
  return shipYears * lorentzFactor(beta)
}

// ─── Ship Time from Earth Time ────────────────────────────────────────────────
export function shipTimeFromEarthTime(earthYears: number, beta: number): number {
  return earthYears / lorentzFactor(beta)
}

// ─── Length Contraction ───────────────────────────────────────────────────────
// L = L₀ / γ  (distance as perceived by ship)
export function contractedDistance(properDistanceLY: number, beta: number): number {
  return properDistanceLY / lorentzFactor(beta)
}

// ─── Minimum travel time at given speed (Earth frame) ────────────────────────
export function minEarthTravelTime(distanceLY: number, beta: number): number {
  return distanceLY / beta
}

// ─── Minimum travel time (ship frame) ────────────────────────────────────────
export function minShipTravelTime(distanceLY: number, beta: number): number {
  return minEarthTravelTime(distanceLY, beta) / lorentzFactor(beta)
}

// ─── Generations on Earth ─────────────────────────────────────────────────────
export function generationsOnEarth(earthYears: number): number {
  return earthYears / HUMAN_GENERATION_YEARS
}

// ─── Departure year + elapsed → Earth arrival year ───────────────────────────
export function earthArrivalYear(departureYear: number, earthYearsElapsed: number): number {
  return departureYear + earthYearsElapsed
}

// ─── Dramatic threshold messages ─────────────────────────────────────────────
export function getDramaticMessage(earthYears: number, departureYear: number): string {
  const arrivalYear = Math.round(departureYear + earthYears)

  if (earthYears < 5) return `A short absence. Most of your friends will still be alive.`
  if (earthYears < 20) return `A generation gap. Your children will be adults when you return.`
  if (earthYears < 50) return `Half a lifetime. Almost everyone you knew will be gone.`
  if (earthYears < 100) return `A full century. No one you knew is alive. The world is unrecognizable.`
  if (earthYears < 500) return `${Math.round(earthYears / 25)} generations have lived and died. You are history.`
  if (earthYears < 1_000) return `You left in ${departureYear}. You return in ${arrivalYear}. Civilizations have risen and fallen.`
  if (earthYears < 10_000) return `${Math.round(earthYears / 1000).toFixed(1)}k years. The last ice age ended 12,000 years ago. Agriculture was just invented.`
  if (earthYears < 100_000) return `${(earthYears / 1000).toFixed(0)}k years. Modern humans have only existed for ~300,000 years.`
  if (earthYears < 1_000_000) return `${(earthYears / 1000).toFixed(0)}k years. Homo sapiens may have evolved beyond recognition — or gone extinct.`
  if (earthYears < 1_000_000_000) return `${(earthYears / 1_000_000).toFixed(1)} million years. The continents have shifted. Earth is geologically different.`
  return `${(earthYears / 1_000_000_000).toFixed(2)} billion years. The Sun has a 5 billion year lifespan. Earth may no longer exist.`
}

// ─── Known destinations ───────────────────────────────────────────────────────
export interface Destination {
  name: string
  distanceLY: number
  description: string
  emoji: string
}

export const DESTINATIONS: Destination[] = [
  {
    name: 'Moon',
    distanceLY: 0.0000035,
    description: 'Our natural satellite — 384,400 km away',
    emoji: '🌕',
  },
  {
    name: 'Mars (closest)',
    distanceLY: 0.0000038,
    description: 'Red planet at closest approach — 56M km',
    emoji: '🔴',
  },
  {
    name: 'Proxima Centauri',
    distanceLY: 4.244,
    description: 'Nearest star system — possible habitable planet (Proxima b)',
    emoji: '⭐',
  },
  {
    name: 'Sirius',
    distanceLY: 8.6,
    description: 'Brightest star in the night sky',
    emoji: '✨',
  },
  {
    name: 'Vega',
    distanceLY: 25.04,
    description: 'Featured in "Contact" by Carl Sagan',
    emoji: '💫',
  },
  {
    name: 'Pleiades',
    distanceLY: 444,
    description: 'Famous open star cluster — the Seven Sisters',
    emoji: '🌟',
  },
  {
    name: 'Orion Nebula',
    distanceLY: 1_344,
    description: 'Active star-forming region, visible to naked eye',
    emoji: '🌫️',
  },
  {
    name: 'Galactic Center',
    distanceLY: 26_673,
    description: 'Sagittarius A* — supermassive black hole, 4M solar masses',
    emoji: '🕳️',
  },
  {
    name: 'Andromeda Galaxy',
    distanceLY: 2_537_000,
    description: 'Nearest major galaxy — will collide with Milky Way in ~4.5B years',
    emoji: '🌌',
  },
  {
    name: 'Virgo Cluster',
    distanceLY: 53_000_000,
    description: 'Nearest galaxy supercluster — ~1300 galaxies',
    emoji: '🪐',
  },
]

// ─── Speed presets ────────────────────────────────────────────────────────────
export interface SpeedPreset {
  label: string
  beta: number
  note: string
}

export const SPEED_PRESETS: SpeedPreset[] = [
  { label: '10% c', beta: 0.10, note: 'Parker Solar Probe max speed scaled up' },
  { label: '50% c', beta: 0.50, note: 'Hypothetical near-future propulsion' },
  { label: '85% c', beta: 0.85, note: 'γ ≈ 1.9 — noticeable dilation begins' },
  { label: '90% c', beta: 0.90, note: 'γ ≈ 2.3 — you age half as fast' },
  { label: '99% c', beta: 0.99, note: 'γ ≈ 7.1 — dramatic dilation' },
  { label: '99.7% c', beta: 0.997, note: 'γ ≈ 12.9 — LHC proton speed' },
  { label: '99.9% c', beta: 0.999, note: 'γ ≈ 22.4 — extreme dilation' },
  { label: '99.99% c', beta: 0.9999, note: 'γ ≈ 70.7 — near theoretical max' },
]

// ─── AI narrative prompt builder ─────────────────────────────────────────────
export function buildNarrativePrompt(
  departureYear: number,
  earthYearsElapsed: number,
  destination: Destination,
  beta: number,
  shipYears: number
): string {
  const arrivalYear = Math.round(departureYear + earthYearsElapsed)
  const gamma = lorentzFactor(beta)

  return `You are a historian and storyteller. A spacecraft left Earth in ${departureYear} traveling to ${destination.name} (${destination.distanceLY} light-years away) at ${(beta * 100).toFixed(2)}% the speed of light.

Due to relativistic time dilation (Lorentz factor γ = ${gamma.toFixed(2)}), the crew experienced only ${shipYears.toFixed(1)} years on the ship, while ${earthYearsElapsed.toFixed(0)} years passed on Earth.

The crew returns to Earth in the year ${arrivalYear}.

Write a vivid, specific, scientifically-grounded 3-paragraph narrative describing:
1. What Earth was like when they left in ${departureYear}
2. What major changes occurred on Earth during those ${earthYearsElapsed.toFixed(0)} years (be specific and dramatic — political, technological, biological, geological changes as appropriate for the timescale)
3. What the crew experiences when they return — the emotional and practical reality of time having passed for everyone but them

Keep it human, poetic, and grounded. Avoid clichés. The timescale should dictate the drama — ${earthYearsElapsed < 100 ? 'focus on personal loss and societal change' : earthYearsElapsed < 10000 ? 'focus on civilizational transformation' : 'focus on geological and evolutionary change'}.`
}
