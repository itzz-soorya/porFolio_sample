import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Bubbles({ count = 120 }) {
  const mesh = useRef()

  const { positions, speeds, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 35      // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50  // y
      positions[i * 3 + 2] = Math.random() * -100         // z (spread into depth)
      speeds[i] = 0.008 + Math.random() * 0.025
      sizes[i] = 0.06 + Math.random() * 0.2
    }

    return { positions, speeds, sizes }
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    const posArray = mesh.current.geometry.attributes.position.array
    const t = state.clock.elapsedTime

    for (let i = 0; i < count; i++) {
      // Float upward
      posArray[i * 3 + 1] += speeds[i]

      // Organic horizontal drift
      posArray[i * 3] += Math.sin(t * 0.5 + i * 1.3) * 0.004
      posArray[i * 3 + 2] += Math.cos(t * 0.3 + i * 0.7) * 0.002

      // Reset if out of view
      if (posArray[i * 3 + 1] > 25) {
        posArray[i * 3 + 1] = -15
        posArray[i * 3] = (Math.random() - 0.5) * 35
      }
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        color="#99ddff"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
