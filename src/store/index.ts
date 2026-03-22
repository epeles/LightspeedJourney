import { create } from 'zustand'
import {
  lorentzFactor,
  earthTimeFromShipTime,
  contractedDistance,
  minShipTravelTime,
  getDramaticMessage,
  earthArrivalYear,
  generationsOnEarth,
  DESTINATIONS,
  Destination,
  buildNarrativePrompt,
} from '../utils/physics'

export interface JourneyResult {
  beta: number
  gamma: number
  shipYears: number
  earthYears: number
  contractedDistanceLY: number
  arrivalYear: number
  generations: number
  dramaticMessage: string
}

interface AppState {
  // Config
  beta: number             // v/c (0 to 0.9999)
  shipYears: number        // years on ship
  departureYear: number
  destination: Destination

  // Setters
  setBeta: (b: number) => void
  setShipYears: (y: number) => void
  setDepartureYear: (y: number) => void
  setDestination: (d: Destination) => void

  // Computed
  result: JourneyResult

  // AI narrative
  narrative: string
  narrativeLoading: boolean
  generateNarrative: (apiKey: string) => Promise<void>
}

function computeResult(beta: number, shipYears: number, departureYear: number, destination: Destination): JourneyResult {
  const gamma = lorentzFactor(beta)
  const earthYears = earthTimeFromShipTime(shipYears, beta)
  const contracted = contractedDistance(destination.distanceLY, beta)
  const arrival = earthArrivalYear(departureYear, earthYears)
  const gens = generationsOnEarth(earthYears)
  const msg = getDramaticMessage(earthYears, departureYear)

  return {
    beta,
    gamma,
    shipYears,
    earthYears,
    contractedDistanceLY: contracted,
    arrivalYear: arrival,
    generations: gens,
    dramaticMessage: msg,
  }
}

const DEFAULT_BETA = 0.9
const DEFAULT_SHIP_YEARS = 10
const DEFAULT_DEPARTURE = new Date().getFullYear()
const DEFAULT_DEST = DESTINATIONS[2] // Proxima Centauri

export const useStore = create<AppState>((set, get) => ({
  beta: DEFAULT_BETA,
  shipYears: DEFAULT_SHIP_YEARS,
  departureYear: DEFAULT_DEPARTURE,
  destination: DEFAULT_DEST,

  result: computeResult(DEFAULT_BETA, DEFAULT_SHIP_YEARS, DEFAULT_DEPARTURE, DEFAULT_DEST),

  setBeta: (beta) => {
    const { shipYears, departureYear, destination } = get()
    set({ beta, result: computeResult(beta, shipYears, departureYear, destination) })
  },

  setShipYears: (shipYears) => {
    const { beta, departureYear, destination } = get()
    set({ shipYears, result: computeResult(beta, shipYears, departureYear, destination) })
  },

  setDepartureYear: (departureYear) => {
    const { beta, shipYears, destination } = get()
    set({ departureYear, result: computeResult(beta, shipYears, departureYear, destination) })
  },

  setDestination: (destination) => {
    const { beta, shipYears, departureYear } = get()
    set({ destination, result: computeResult(beta, shipYears, departureYear, destination) })
  },

  narrative: '',
  narrativeLoading: false,

  generateNarrative: async (apiKey: string) => {
    const { beta, shipYears, departureYear, destination, result } = get()
    set({ narrativeLoading: true, narrative: '' })

    const prompt = buildNarrativePrompt(
      departureYear,
      result.earthYears,
      destination,
      beta,
      shipYears
    )

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 700,
          messages: [{ role: 'user', content: prompt }],
        }),
      })
      const data = await res.json()
      const text = data.content?.[0]?.text || 'Narrative unavailable.'
      set({ narrative: text, narrativeLoading: false })
    } catch {
      set({ narrative: 'Failed to generate narrative. Check your API key.', narrativeLoading: false })
    }
  },
}))
