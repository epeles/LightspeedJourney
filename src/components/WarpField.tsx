import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface StarfieldProps {
  beta: number
}

function WarpStars({ beta }: { beta: number }) {
  const meshRef = useRef<THREE.Points>(null)
  const count = 2000

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100 - 10
      vel[i] = 0.1 + Math.random() * 0.3
    }
    return { positions: pos, velocities: vel }
  }, [])

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array
    const speed = beta * 15 + 0.05

    for (let i = 0; i < count; i++) {
      pos[i * 3 + 2] += velocities[i] * speed * delta * 60

      if (pos[i * 3 + 2] > 15) {
        pos[i * 3] = (Math.random() - 0.5) * 20
        pos[i * 3 + 1] = (Math.random() - 0.5) * 20
        pos[i * 3 + 2] = -80
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  // Star color shifts to blue (doppler) at high speed
  const color = useMemo(() => {
    const r = Math.max(0, 1 - beta * 1.5)
    const g = Math.max(0.3, 1 - beta * 0.8)
    const b = 1.0
    return new THREE.Color(r, g, b)
  }, [beta])

  // Star elongation at high speeds
  const starSize = 0.04 + beta * 0.12

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={starSize}
        transparent
        opacity={0.7 + beta * 0.3}
        sizeAttenuation
      />
    </points>
  )
}

export default function WarpField({ beta }: StarfieldProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <WarpStars beta={beta} />
      </Canvas>
    </div>
  )
}
