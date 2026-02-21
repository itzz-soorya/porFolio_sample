import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CameraController() {
  const { camera, scene } = useThree()

  useEffect(() => {
    // Initial camera
    camera.position.set(0, 1, 8)
    camera.fov = 55
    camera.updateProjectionMatrix()

    // Fog & background
    scene.fog = new THREE.FogExp2('#0a3050', 0.01)
    scene.background = new THREE.Color('#0c3858')

    // Color/depth zones for smooth transitions
    const zones = [
      { at: 0,   bg: '#0c3858', fog: 0.008 },
      { at: 0.25, bg: '#0a3050', fog: 0.013 },
      { at: 0.5,  bg: '#072840', fog: 0.018 },
      { at: 0.75, bg: '#051e32', fog: 0.022 },
      { at: 1.0,  bg: '#031420', fog: 0.026 },
    ]

    // Scroll-driven camera timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2,
        onUpdate: (self) => {
          const p = self.progress

          // Update fov for zoom-out feeling
          camera.fov = 55 + p * 15
          camera.updateProjectionMatrix()

          // Smooth zone-based color & fog transition
          for (let i = 0; i < zones.length - 1; i++) {
            if (p >= zones[i].at && p <= zones[i + 1].at) {
              const t = (p - zones[i].at) / (zones[i + 1].at - zones[i].at)
              const c1 = new THREE.Color(zones[i].bg)
              const c2 = new THREE.Color(zones[i + 1].bg)
              scene.background.copy(c1).lerp(c2, t)
              scene.fog.color.copy(c1).lerp(c2, t)
              scene.fog.density = zones[i].fog + (zones[i + 1].fog - zones[i].fog) * t
              break
            }
          }
        },
      },
    })

    // Camera travels forward into depth & descends
    tl.to(camera.position, {
      z: -55,
      y: -4,
      ease: 'none',
      duration: 1,
    }, 0)

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [camera, scene])

  return null
}
