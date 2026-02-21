import { useEffect, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// 3D scene components
import CameraController from './components/CameraController'
import Bubbles from './components/Bubbles'
import LightRays from './components/LightRays'
import CoralReef from './components/CoralReef'
import OceanFloor from './components/OceanFloor'
import SeaPlants from './components/SeaPlants'

// UI sections
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import GitHub from './components/GitHub'
import Contact from './components/Contact'

gsap.registerPlugin(ScrollTrigger)

/* ── Decorative CSS bubbles on top ── */
function CSSBubbles() {
  const bubbles = useMemo(() =>
    Array.from({ length: 18 }, () => ({
      left: Math.random() * 100,
      size: 4 + Math.random() * 14,
      duration: 9 + Math.random() * 14,
      delay: Math.random() * 12,
      drift: (Math.random() - 0.5) * 70,
    })), []
  )

  return (
    <div className="css-bubbles">
      {bubbles.map((b, i) => (
        <div
          key={i}
          className="css-bubble"
          style={{
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            '--drift': `${b.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

function App() {
  useEffect(() => {
    // Scroll-triggered section reveal animations
    const timer = setTimeout(() => {
      gsap.utils.toArray('.section-inner').forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      // Hero entrance
      gsap.from('.hero-content', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3,
      })

      gsap.from('.scroll-indicator', {
        opacity: 0,
        duration: 1,
        delay: 1.5,
      })
    }, 200)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Fixed 3D underwater background */}
      <div className="canvas-bg">
        <Canvas
          camera={{ position: [0, 1, 8], fov: 55, near: 0.1, far: 200 }}
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 1.5]}
        >
          <CameraController />

          {/* Ambient ocean lighting */}
          <ambientLight intensity={0.5} color="#5599bb" />
          <directionalLight position={[5, 20, 5]} intensity={0.7} color="#aaddff" />
          <directionalLight position={[-3, 15, -10]} intensity={0.3} color="#88ccee" />
          <pointLight position={[0, 8, -20]} intensity={0.8} color="#3388aa" distance={60} />
          <pointLight position={[-6, -2, -45]} intensity={0.5} color="#225577" distance={50} />

          {/* Warm accent lights for corals */}
          <pointLight position={[-8, -5, -15]} intensity={0.3} color="#ff8855" distance={15} />
          <pointLight position={[7, -5, -30]} intensity={0.3} color="#ff6644" distance={15} />
          <pointLight position={[0, -5, -65]} intensity={0.25} color="#ff7744" distance={20} />

          {/* Scene elements */}
          <Bubbles count={100} />
          <LightRays />
          <CoralReef />
          <OceanFloor />
          <SeaPlants />
        </Canvas>
      </div>

      {/* CSS atmosphere overlays */}
      <div className="light-rays-overlay" />
      <CSSBubbles />

      {/* Navigation */}
      <Navbar />

      {/* Scrollable page content */}
      <main className="content">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <GitHub />
        <Contact />
      </main>

      <footer className="footer">
        <p>
          © 2026 <a href="https://github.com/itzz-soorya" target="_blank" rel="noopener noreferrer">Soorya</a>
          . Crafted with React, Three.js & GSAP
        </p>
      </footer>
    </>
  )
}

export default App
