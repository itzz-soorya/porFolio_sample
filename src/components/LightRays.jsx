import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function LightRays() {
  const groupRef = useRef()
  
  const rays = useMemo(() => {
    const items = []
    // More rays, spread across the depth
    for (let i = 0; i < 12; i++) {
      items.push({
        x: (Math.random() - 0.5) * 25,
        z: -5 - Math.random() * 80,
        width: 0.5 + Math.random() * 1.2,
        height: 35,
        speed: 0.15 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        baseOpacity: 0.04 + Math.random() * 0.04,
        color: ['#55aadd', '#4499cc', '#66bbee', '#77ccee'][Math.floor(Math.random() * 4)],
        rotZ: (Math.random() - 0.5) * 0.2,
      })
    }
    return items
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.children.forEach((child, i) => {
      const ray = rays[i]
      child.material.opacity =
        ray.baseOpacity + Math.sin(state.clock.elapsedTime * ray.speed + ray.phase) * 0.03
    })
  })

  return (
    <group ref={groupRef}>
      {rays.map((ray, i) => (
        <mesh key={i} position={[ray.x, 12, ray.z]} rotation={[0, 0, ray.rotZ]}>
          <planeGeometry args={[ray.width, ray.height]} />
          <meshBasicMaterial
            color={ray.color}
            transparent
            opacity={ray.baseOpacity}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}
