import { useState } from 'react'
import { useStore } from '../store'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

function formatYears(y: number): string {
  if (y < 1) return `${(y * 365.25).toFixed(0)} days`
  if (y < 100) return `${y.toFixed(1)} years`
  if (y < 1_000) return `${y.toFixed(0)} years`
  if (y < 1_000_000) return `${(y / 1000).toFixed(1)}k years`
  if (y < 1_000_000_000) return `${(y / 1_000_000).toFixed(2)}M years`
  return `${(y / 1_000_000_000).toFixed(3)}B years`
}

function MetricCard({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.02)',
      border: `1px solid ${color}22`,
      borderLeft: `3px solid ${color}`,
      borderRadius: 6,
      padding: '12px 14px',
    }}>
      <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: '1.1rem', color, fontFamily: 'Orbitron, monospace', fontWeight: 700, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginTop: 4, fontFamily: 'Exo 2, sans-serif' }}>{sub}</div>}
    </div>
  )
}

export default function Results() {
  const { result, destination, shipYears, departureYear, narrative, narrativeLoading, generateNarrative } = useStore()
  const [apiKey, setApiKey] = useState('')
  const [showInput, setShowInput] = useState(false)

  // Build comparison chart data
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const shipT = (shipYears / 20) * i
    const earthT = shipT * result.gamma
    return {
      ship: parseFloat(shipT.toFixed(2)),
      earth: parseFloat(earthT.toFixed(2)),
    }
  })

  const dilationRatio = result.earthYears / result.shipYears

  return (
    <div style={{ padding: '20px', height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Mission header */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 14 }}>
        <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.15em' }}>MISSION REPORT</div>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#fff', marginTop: 4 }}>
          {destination.emoji} {destination.name}
        </div>
        <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Exo 2, sans-serif', marginTop: 2 }}>
          {destination.description}
        </div>
      </div>

      {/* Key metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <MetricCard
          label="TIME ON SHIP"
          value={formatYears(result.shipYears)}
          sub={`Crew ages ${result.shipYears.toFixed(0)} years`}
          color="#a8ff78"
        />
        <MetricCard
          label="TIME ON EARTH"
          value={formatYears(result.earthYears)}
          sub={`While you were gone`}
          color="#ff6b35"
        />
        <MetricCard
          label="LORENTZ FACTOR γ"
          value={result.gamma.toFixed(4)}
          sub={`Time dilation ratio`}
          color="#00d4ff"
        />
        <MetricCard
          label="EARTH ARRIVAL YEAR"
          value={result.arrivalYear > 1_000_000
            ? `Year ${(result.arrivalYear / 1000).toFixed(0)}k`
            : result.arrivalYear.toFixed(0)}
          sub={`Departed ${departureYear}`}
          color="#ffd700"
        />
        <MetricCard
          label="GENERATIONS ON EARTH"
          value={result.generations < 1 ? `< 1` : result.generations < 1000 ? result.generations.toFixed(0) : `${(result.generations / 1000).toFixed(1)}k`}
          sub={`At 25 years/generation`}
          color="#bc8cff"
        />
        <MetricCard
          label="CONTRACTED DISTANCE"
          value={`${result.contractedDistanceLY < 0.01
            ? (result.contractedDistanceLY * 9.461e12).toFixed(0) + ' km'
            : result.contractedDistanceLY.toFixed(4) + ' ly'}`}
          sub={`As perceived from ship`}
          color="#ff9ff3"
        />
      </div>

      {/* Dramatic message */}
      <div style={{
        background: 'rgba(255,107,53,0.06)',
        border: '1px solid rgba(255,107,53,0.2)',
        borderRadius: 8,
        padding: '14px 16px',
        fontSize: '0.75rem',
        fontFamily: 'Exo 2, sans-serif',
        fontStyle: 'italic',
        color: 'rgba(255,255,255,0.7)',
        lineHeight: 1.7,
      }}>
        "{result.dramaticMessage}"
      </div>

      {/* Timeline comparison chart */}
      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: 14 }}>
        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em', marginBottom: 12 }}>
          SHIP TIME vs EARTH TIME (years)
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={chartData}>
            <XAxis dataKey="ship" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }} axisLine={false} tickLine={false} label={{ value: 'Ship years', fill: 'rgba(255,255,255,0.2)', fontSize: 9, position: 'insideBottom', offset: -2 }} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0a0f1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, fontSize: '0.7rem' }}
              labelFormatter={(v) => `Ship: ${v} yr`}
              formatter={(v: number, name: string) => [
                `${v.toFixed(2)} yr`,
                name === 'earth' ? 'Earth time' : 'Ship time'
              ]}
            />
            <Legend wrapperStyle={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }} />
            <Line type="monotone" dataKey="ship" stroke="#a8ff78" strokeWidth={2} dot={false} name="ship" />
            <Line type="monotone" dataKey="earth" stroke="#ff6b35" strokeWidth={2} dot={false} name="earth" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* AI Narrative */}
      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(188,140,255,0.15)', borderRadius: 8, padding: 14 }}>
        <div style={{ fontSize: '0.6rem', color: 'rgba(188,140,255,0.7)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em', marginBottom: 10 }}>
          AI HISTORICAL NARRATIVE
        </div>
        {narrativeLoading ? (
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', fontFamily: 'Share Tech Mono, monospace' }}>
            Generating historical record...
          </div>
        ) : narrative ? (
          <div style={{ fontSize: '0.72rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.7)', fontFamily: 'Exo 2, sans-serif', whiteSpace: 'pre-wrap' }}>
            {narrative}
          </div>
        ) : (
          <div>
            {showInput ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <input
                  type="password"
                  placeholder="sk-ant-api..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 4,
                    padding: '7px 10px',
                    color: '#fff',
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: '0.7rem',
                    outline: 'none',
                  }}
                />
                <button
                  onClick={() => { if (apiKey) { generateNarrative(apiKey); setShowInput(false) } }}
                  style={{
                    background: 'rgba(188,140,255,0.1)',
                    border: '1px solid rgba(188,140,255,0.3)',
                    color: '#bc8cff',
                    padding: '8px',
                    borderRadius: 4,
                    fontSize: '0.7rem',
                    fontFamily: 'Share Tech Mono, monospace',
                    cursor: 'pointer',
                  }}
                >
                  GENERATE WITH CLAUDE AI
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowInput(true)}
                style={{
                  width: '100%',
                  background: 'rgba(188,140,255,0.07)',
                  border: '1px solid rgba(188,140,255,0.2)',
                  color: 'rgba(188,140,255,0.7)',
                  padding: '10px',
                  borderRadius: 6,
                  fontSize: '0.7rem',
                  fontFamily: 'Share Tech Mono, monospace',
                  cursor: 'pointer',
                  letterSpacing: '0.08em',
                }}
              >
                ✦ GENERATE AI HISTORICAL NARRATIVE
              </button>
            )}
            <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.2)', marginTop: 6, fontFamily: 'Exo 2, sans-serif' }}>
              Requires Anthropic API key · Narrative is constrained by actual Earth years elapsed
            </div>
          </div>
        )}
      </div>

    </div>
  )
}
