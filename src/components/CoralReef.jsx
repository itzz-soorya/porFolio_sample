import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Generate a coral branch shape
function createCoralGeometry(type) {
  switch (type) {
    case 'brain': {
      // Round brain coral
      const geo = new THREE.SphereGeometry(1, 12, 10)
      const pos = geo.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const bump = 0.85 + Math.random() * 0.3
        pos.setX(i, pos.getX(i) * bump)
        pos.setY(i, pos.getY(i) * bump)
        pos.setZ(i, pos.getZ(i) * bump)
      }
      geo.computeVertexNormals()
      return geo
    }
    case 'tube': {
      // Tube coral
      return new THREE.CylinderGeometry(0.08, 0.15, 1, 6)
    }
    case 'fan': {
      // Fan coral - flat disc
      const geo = new THREE.CircleGeometry(1, 8)
      return geo
    }
    case 'staghorn': {
      // Branch coral approximation
      return new THREE.ConeGeometry(0.2, 1.5, 5)
    }
    default:
      return new THREE.DodecahedronGeometry(0.5, 0)
  }
}

// Single coral cluster
function CoralCluster({ position, color, scale = 1, type = 'brain' }) {
  const meshRef = useRef()
  const geometry = useMemo(() => createCoralGeometry(type), [type])

  useFrame((state) => {
    if (!meshRef.current) return
    // Gentle sway
    meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3 + position[0]) * 0.02
  })

  return (
    <mesh ref={meshRef} position={position} geometry={geometry} scale={scale}>
      <meshStandardMaterial
        color={color}
        roughness={0.7}
        metalness={0.1}
        emissive={color}
        emissiveIntensity={0.08}
      />
    </mesh>
  )
}

// Branch coral — cluster of cylindrical tubes
function BranchCoral({ position, color, count = 5 }) {
  const branches = useMemo(() => {
    const items = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const r = 0.2 + Math.random() * 0.3
      items.push({
        x: Math.cos(angle) * r,
        z: Math.sin(angle) * r,
        height: 0.8 + Math.random() * 1.5,
        lean: (Math.random() - 0.5) * 0.3,
        tilt: (Math.random() - 0.5) * 0.3,
      })
    }
    return items
  }, [count])

  return (
    <group position={position}>
      {branches.map((b, i) => (
        <mesh key={i} position={[b.x, b.height / 2, b.z]} rotation={[b.tilt, 0, b.lean]}>
          <cylinderGeometry args={[0.04, 0.1, b.height, 5]} />
          <meshStandardMaterial
            color={color}
            roughness={0.6}
            emissive={color}
            emissiveIntensity={0.06}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function CoralReef() {
  const corals = useMemo(() => {
    const items = []
    const colors = [
      '#ff6b4a', // warm orange-red
      '#ff4466', // coral pink
      '#ff8844', // bright orange
      '#ee5533', // red-orange
      '#ffaa33', // golden
      '#cc3366', // deep pink
      '#ff6688', // soft pink
      '#dd4422', // deep red
      '#ffcc44', // yellow
      '#ff7755', // salmon
      '#aa44cc', // purple
      '#44aadd', // blue (some blue corals)
      '#33cc88', // green coral
      '#77ddaa', // sea green
    ]

    // Left reef cluster (near camera start)
    for (let i = 0; i < 12; i++) {
      items.push({
        position: [-8 + Math.random() * 6, -7.5 + Math.random() * 1.5, -5 - Math.random() * 25],
        color: colors[Math.floor(Math.random() * colors.length)],
        scale: 0.4 + Math.random() * 1.2,
        type: ['brain', 'staghorn', 'fan'][Math.floor(Math.random() * 3)],
      })
    }

    // Right reef cluster
    for (let i = 0; i < 12; i++) {
      items.push({
        position: [4 + Math.random() * 6, -7.5 + Math.random() * 1.5, -5 - Math.random() * 25],
        color: colors[Math.floor(Math.random() * colors.length)],
        scale: 0.4 + Math.random() * 1.2,
        type: ['brain', 'staghorn', 'fan'][Math.floor(Math.random() * 3)],
      })
    }

    // Mid-depth reef (both sides)
    for (let i = 0; i < 20; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      items.push({
        position: [
          side * (5 + Math.random() * 8),
          -7 + Math.random() * 2,
          -25 - Math.random() * 40,
        ],
        color: colors[Math.floor(Math.random() * colors.length)],
        scale: 0.3 + Math.random() * 1.5,
        type: ['brain', 'staghorn', 'fan', 'brain'][Math.floor(Math.random() * 4)],
      })
    }

    // Deep reef — ocean floor clusters
    for (let i = 0; i < 15; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 30,
          -7.5 + Math.random() * 1,
          -60 - Math.random() * 30,
        ],
        color: colors[Math.floor(Math.random() * colors.length)],
        scale: 0.5 + Math.random() * 1.8,
        type: ['brain', 'staghorn'][Math.floor(Math.random() * 2)],
      })
    }

    return items
  }, [])

  // Branch corals
  const branches = useMemo(() => {
    const items = []
    const branchColors = ['#ff6644', '#ff4466', '#ff8833', '#cc3355', '#ffaa44', '#ff6688', '#ee5522', '#33cc88']

    for (let i = 0; i < 18; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      items.push({
        position: [
          side * (3 + Math.random() * 10),
          -7.8,
          -3 - Math.random() * 80,
        ],
        color: branchColors[Math.floor(Math.random() * branchColors.length)],
        count: 4 + Math.floor(Math.random() * 6),
      })
    }
    return items
  }, [])

  // Smaller rock formations
  const rocks = useMemo(() => {
    const items = []
    for (let i = 0; i < 12; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 30,
          -8 + Math.random() * 0.5,
          -10 - Math.random() * 70,
        ],
        scale: [
          0.5 + Math.random() * 2,
          0.3 + Math.random() * 1,
          0.5 + Math.random() * 2,
        ],
        color: ['#1a3040', '#152838', '#1e3848', '#0f2030'][Math.floor(Math.random() * 4)],
      })
    }
    return items
  }, [])

  return (
    <group>
      {/* Coral formations */}
      {corals.map((c, i) => (
        <CoralCluster key={`coral-${i}`} {...c} />
      ))}

      {/* Branch corals */}
      {branches.map((b, i) => (
        <BranchCoral key={`branch-${i}`} {...b} />
      ))}

      {/* Rocks */}
      {rocks.map((r, i) => (
        <mesh key={`rock-${i}`} position={r.position} scale={r.scale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={r.color} roughness={0.9} metalness={0.05} />
        </mesh>
      ))}
    </group>
  )
}
