import { useRef, useEffect, useMemo } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function UnderwaterScene() {
  const { scene, camera, gl } = useThree()

  useEffect(() => {
    // Camera setup
    camera.position.set(0, 2, 10)
    camera.fov = 60
    camera.near = 0.1
    camera.far = 200
    camera.updateProjectionMatrix()

    // Initial fog — lighter to show the vibrant scene
    scene.fog = new THREE.FogExp2('#0a3050', 0.012)
    scene.background = new THREE.Color('#0c3858')

    // GSAP scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
        onUpdate: (self) => {
          const progress = self.progress

          // Beautiful ocean gradient transitions
          if (progress < 0.15) {
            // Near surface — bright aqua/teal with visible light
            const t = progress / 0.15
            const bg = new THREE.Color('#0c3858').lerp(new THREE.Color('#0a3050'), t)
            scene.background = bg
            scene.fog.color = bg
            scene.fog.density = 0.008 + t * 0.006
          } else if (progress < 0.4) {
            // Light underwater zone — rich blue-green
            const t = (progress - 0.15) / 0.25
            const bg = new THREE.Color('#0a3050').lerp(new THREE.Color('#082840'), t)
            scene.background = bg
            scene.fog.color = bg
            scene.fog.density = 0.014 + t * 0.006
          } else if (progress < 0.7) {
            // Mid depth — deeper blue
            const t = (progress - 0.4) / 0.3
            const bg = new THREE.Color('#082840').lerp(new THREE.Color('#051e30'), t)
            scene.background = bg
            scene.fog.color = bg
            scene.fog.density = 0.020 + t * 0.005
          } else {
            // Deep sea — dark but still blue
            const t = (progress - 0.7) / 0.3
            const bg = new THREE.Color('#051e30').lerp(new THREE.Color('#031420'), t)
            scene.background = bg
            scene.fog.color = bg
            scene.fog.density = 0.025 + t * 0.004
          }
        },
      },
    })

    // Camera Z movement — diving forward into depth
    tl.to(camera.position, {
      z: -90,
      ease: 'none',
      duration: 1,
    }, 0)

    // Slight camera Y movement — descend a bit
    tl.to(camera.position, {
      y: -3,
      ease: 'power1.inOut',
      duration: 1,
    }, 0)

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [camera, scene])

  return null
}
