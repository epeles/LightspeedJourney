import { useStore } from '../store'
import { lorentzFactor, SPEED_PRESETS, DESTINATIONS } from '../utils/physics'

export default function Controls() {
  const {
    beta, setBeta,
    shipYears, setShipYears,
    departureYear, setDepartureYear,
    destination, setDestination,
    result,
  } = useStore()

  const gamma = lorentzFactor(beta)
  const betaPct = (beta * 100).toFixed(2)

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      padding: '20px',
      height: '100%',
      overflowY: 'auto',
    }}>

      {/* Header */}
      <div>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: '0.85rem', color: '#00d4ff', letterSpacing: '0.15em' }}>
          MISSION PARAMETERS
        </div>
        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginTop: 4, fontFamily: 'Share Tech Mono, monospace' }}>
          CONFIGURE YOUR RELATIVISTIC JOURNEY
        </div>
      </div>

      {/* Velocity */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em' }}>VELOCITY</span>
          <span style={{ fontSize: '0.9rem', color: '#00d4ff', fontFamily: 'Orbitron, monospace', fontWeight: 700 }}>
            {betaPct}% <span style={{ fontSize: '0.6rem', opacity: 0.7 }}>of c</span>
          </span>
        </div>
        <input
          type="range" min="0.01" max="0.9999" step="0.0001"
          value={beta}
          onChange={(e) => setBeta(parseFloat(e.target.value))}
          style={{ width: '100%', accentColor: '#00d4ff', cursor: 'pointer' }}
        />
        {/* Lorentz bar */}
        <div style={{ marginTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'Share Tech Mono, monospace' }}>LORENTZ FACTOR γ</span>
            <span style={{ fontSize: '0.75rem', color: '#ff6b35', fontFamily: 'Orbitron, monospace', fontWeight: 700 }}>
              {gamma.toFixed(3)}
            </span>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${Math.min((gamma / 100) * 100, 100)}%`,
              background: 'linear-gradient(90deg, #00d4ff, #ff6b35)',
              borderRadius: 2,
              boxShadow: '0 0 8px #ff6b35',
              transition: 'width 0.1s',
            }} />
          </div>
        </div>

        {/* Speed presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
          {SPEED_PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => setBeta(p.beta)}
              title={p.note}
              style={{
                padding: '4px 10px',
                borderRadius: 4,
                fontSize: '0.6rem',
                fontFamily: 'Share Tech Mono, monospace',
                background: Math.abs(beta - p.beta) < 0.001 ? 'rgba(0,212,255,0.2)' : 'rgba(255,255,255,0.04)',
                border: Math.abs(beta - p.beta) < 0.001 ? '1px solid rgba(0,212,255,0.5)' : '1px solid rgba(255,255,255,0.08)',
                color: Math.abs(beta - p.beta) < 0.001 ? '#00d4ff' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Destination */}
      <div>
        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em', marginBottom: 8 }}>
          DESTINATION
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 200, overflowY: 'auto' }}>
          {DESTINATIONS.map((d) => (
            <button
              key={d.name}
              onClick={() => setDestination(d)}
              style={{
                padding: '8px 12px',
                borderRadius: 6,
                background: destination.name === d.name ? 'rgba(0,212,255,0.1)' : 'rgba(255,255,255,0.02)',
                border: destination.name === d.name ? '1px solid rgba(0,212,255,0.4)' : '1px solid rgba(255,255,255,0.06)',
                color: destination.name === d.name ? '#00d4ff' : 'rgba(255,255,255,0.5)',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: '0.7rem', fontFamily: 'Exo 2, sans-serif' }}>
                {d.emoji} {d.name}
              </span>
              <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'Share Tech Mono, monospace' }}>
                {d.distanceLY >= 1 ? `${d.distanceLY.toLocaleString()} ly` : `${(d.distanceLY * 9.461e12).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Ship travel time */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em' }}>SHIP TRAVEL TIME</span>
          <span style={{ fontSize: '0.85rem', color: '#a8ff78', fontFamily: 'Orbitron, monospace' }}>
            {shipYears} <span style={{ fontSize: '0.6rem', opacity: 0.7 }}>yr</span>
          </span>
        </div>
        <input
          type="range" min="1" max="100" step="1"
          value={shipYears}
          onChange={(e) => setShipYears(parseInt(e.target.value))}
          style={{ width: '100%', accentColor: '#a8ff78', cursor: 'pointer' }}
        />
      </div>

      {/* Departure year */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em' }}>DEPARTURE YEAR</span>
          <span style={{ fontSize: '0.85rem', color: '#ffd700', fontFamily: 'Orbitron, monospace' }}>
            {departureYear}
          </span>
        </div>
        <input
          type="range" min="2025" max="2200" step="1"
          value={departureYear}
          onChange={(e) => setDepartureYear(parseInt(e.target.value))}
          style={{ width: '100%', accentColor: '#ffd700', cursor: 'pointer' }}
        />
      </div>

    </div>
  )
}
