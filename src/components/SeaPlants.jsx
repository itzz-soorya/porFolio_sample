import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function SeaPlants() {
  const groupRef = useRef()

  const plants = useMemo(() => {
    const items = []
    const plantColors = [
      '#1a7a55', '#0d6644', '#228855', '#33aa66',
      '#116644', '#0f553a', '#2d9960', '#44bb77',
      '#0a4a3a', '#167755',
    ]
    for (let i = 0; i < 35; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      items.push({
        x: side * (2 + Math.random() * 12),
        z: -3 - Math.random() * 85,
        height: 1 + Math.random() * 4,
        width: 0.08 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.5,
        color: plantColors[Math.floor(Math.random() * plantColors.length)],
      })
    }
    return items
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.children.forEach((child, idx) => {
      const plant = plants[idx]
      child.rotation.z = Math.sin(state.clock.elapsedTime * plant.speed + plant.phase) * 0.12
      child.rotation.x = Math.sin(state.clock.elapsedTime * plant.speed * 0.7 + plant.phase) * 0.04
    })
  })

  return (
    <group ref={groupRef}>
      {plants.map((plant, i) => (
        <mesh key={i} position={[plant.x, -7.5 + plant.height / 2, plant.z]}>
          <boxGeometry args={[plant.width, plant.height, 0.05]} />
          <meshStandardMaterial
            color={plant.color}
            roughness={0.8}
            side={THREE.DoubleSide}
            emissive={plant.color}
            emissiveIntensity={0.03}
          />
        </mesh>
      ))}
    </group>
  )
}
