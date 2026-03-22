import { useStore } from './store'
import WarpField from './components/WarpField'
import Controls from './components/Controls'
import Results from './components/Results'
import { lorentzFactor } from './utils/physics'

export default function App() {
  const { beta, result } = useStore()
  const gamma = lorentzFactor(beta)

  // HUD color based on speed
  const hudColor = beta > 0.99 ? '#ff4444' : beta > 0.9 ? '#ff6b35' : beta > 0.7 ? '#ffd700' : '#00d4ff'

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative', background: '#020814' }}>

      {/* Animated warp background */}
      <WarpField beta={beta} />

      {/* Scanline overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
      }} />

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(2,8,20,0.8) 100%)',
      }} />

      {/* Main layout */}
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100vh' }}>

        {/* Top HUD bar */}
        <header style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          height: 54,
          borderBottom: `1px solid ${hudColor}22`,
          background: 'rgba(2,8,20,0.85)',
          backdropFilter: 'blur(10px)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: '1rem', color: '#fff', letterSpacing: '0.1em' }}>
              LIGHT<span style={{ color: hudColor }}>SPEED</span>JOURNEY
            </div>
            <div style={{
              fontSize: '0.55rem',
              color: 'rgba(255,255,255,0.3)',
              fontFamily: 'Share Tech Mono, monospace',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '2px 8px',
              borderRadius: 3,
              letterSpacing: '0.08em',
            }}>
              RELATIVISTIC TIME DILATION v0.1
            </div>
          </div>

          {/* Live HUD metrics */}
          <div style={{ display: 'flex', gap: 32, fontFamily: 'Share Tech Mono, monospace' }}>
            {[
              { label: 'VELOCITY', value: `${(beta * 100).toFixed(3)}% c`, color: hudColor },
              { label: 'γ FACTOR', value: gamma.toFixed(4), color: '#ff6b35' },
              { label: 'SHIP TIME', value: `${result.shipYears}y`, color: '#a8ff78' },
              { label: 'EARTH TIME', value: result.earthYears < 1000
                ? `${result.earthYears.toFixed(1)}y`
                : result.earthYears < 1_000_000
                ? `${(result.earthYears/1000).toFixed(1)}ky`
                : `${(result.earthYears/1_000_000).toFixed(2)}My`, color: '#ff6b35' },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.48rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em' }}>{label}</div>
                <div style={{ fontSize: '0.8rem', color, fontFamily: 'Orbitron, monospace', marginTop: 1 }}>{value}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.2)', fontFamily: 'Share Tech Mono, monospace' }}>
            EINSTEIN SR · 1905
          </div>
        </header>

        {/* Main content */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

          {/* Left panel — Controls */}
          <div style={{
            width: 300,
            borderRight: `1px solid ${hudColor}18`,
            background: 'rgba(2,8,20,0.75)',
            backdropFilter: 'blur(10px)',
            overflow: 'hidden',
          }}>
            <Controls />
          </div>

          {/* Center — warp visualization + dramatic message */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12, padding: 20 }}>

            {/* Speed ring */}
            <div style={{
              width: 200, height: 200,
              borderRadius: '50%',
              border: `2px solid ${hudColor}44`,
              boxShadow: `0 0 40px ${hudColor}22, inset 0 0 40px ${hudColor}11`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(2,8,20,0.6)',
              backdropFilter: 'blur(4px)',
            }}>
              <div style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.15em' }}>VELOCITY</div>
              <div style={{ fontSize: '1.8rem', fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: hudColor, lineHeight: 1 }}>
                {(beta * 100).toFixed(1)}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Orbitron, sans-serif' }}>% of c</div>
              <div style={{ marginTop: 8, width: '60%', height: 1, background: `linear-gradient(90deg, transparent, ${hudColor}88, transparent)` }} />
              <div style={{ fontSize: '0.6rem', color: '#ff6b35', fontFamily: 'Orbitron, monospace', marginTop: 6 }}>γ = {gamma.toFixed(3)}</div>
            </div>

            {/* Ratio indicator */}
            <div style={{
              textAlign: 'center',
              background: 'rgba(2,8,20,0.7)',
              border: `1px solid rgba(255,255,255,0.06)`,
              borderRadius: 8,
              padding: '12px 24px',
              backdropFilter: 'blur(4px)',
            }}>
              <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.1em' }}>
                TIME DILATION RATIO
              </div>
              <div style={{ fontSize: '1.2rem', fontFamily: 'Orbitron, sans-serif', fontWeight: 700, color: '#fff', marginTop: 4 }}>
                1 ship-year =
                <span style={{ color: '#ff6b35' }}> {gamma.toFixed(3)} </span>
                Earth-years
              </div>
            </div>

            {/* Formula display */}
            <div style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize: '0.65rem',
              color: 'rgba(255,255,255,0.2)',
              textAlign: 'center',
              lineHeight: 1.8,
            }}>
              Δt<sub>earth</sub> = Δτ<sub>ship</sub> × γ &nbsp;·&nbsp; γ = 1 / √(1 − β²) &nbsp;·&nbsp; β = v/c
            </div>

          </div>

          {/* Right panel — Results */}
          <div style={{
            width: 380,
            borderLeft: `1px solid ${hudColor}18`,
            background: 'rgba(2,8,20,0.75)',
            backdropFilter: 'blur(10px)',
            overflow: 'hidden',
          }}>
            <Results />
          </div>
        </div>

        {/* Bottom status bar */}
        <footer style={{
          height: 28,
          borderTop: `1px solid rgba(255,255,255,0.05)`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 24,
          background: 'rgba(2,8,20,0.9)',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)', fontFamily: 'Share Tech Mono, monospace', letterSpacing: '0.08em' }}>
            PHYSICS: SPECIAL RELATIVITY · LORENTZ TRANSFORMATION · LENGTH CONTRACTION · TWIN PARADOX
          </span>
          <span style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.15)', fontFamily: 'Share Tech Mono, monospace', marginLeft: 'auto' }}>
            github.com/epeles/LightspeedJourney
          </span>
        </footer>
      </div>
    </div>
  )
}
