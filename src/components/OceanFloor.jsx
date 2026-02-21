import { useMemo } from 'react'
import * as THREE from 'three'

export default function OceanFloor() {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(100, 160, 60, 60)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      pos.setZ(i, Math.random() * 0.8 - 0.2)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <group>
      {/* Main sandy floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -8, -50]}
        geometry={geometry}
      >
        <meshStandardMaterial
          color="#1a3345"
          roughness={0.95}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Sandy patches for variety */}
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, Math.random() * Math.PI]}
          position={[
            (Math.random() - 0.5) * 30,
            -7.95,
            -10 - Math.random() * 70,
          ]}
        >
          <circleGeometry args={[2 + Math.random() * 3, 8]} />
          <meshStandardMaterial
            color={['#1e3a4a', '#223d50', '#19334a'][Math.floor(Math.random() * 3)]}
            roughness={1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}
