import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Portfolio Data ──
const ABOUT_TEXT = `I'm a creative developer who loves building immersive web experiences. 
With a passion for blending design and technology, I craft interfaces that feel alive. 
Currently exploring the depths of 3D web, animation, and interactive storytelling.`

const SKILLS = [
  'React', 'Three.js', 'JavaScript', 'TypeScript',
  'GSAP', 'Node.js', 'CSS/SASS', 'WebGL',
  'Figma', 'Git', 'Python', 'Next.js',
]

const PROJECTS = [
  {
    title: 'Ocean Explorer',
    desc: 'An interactive 3D ocean simulation with realistic water physics.',
    tech: 'Three.js • React • WebGL',
  },
  {
    title: 'Data Depths',
    desc: 'A data visualization dashboard with animated charts and real-time updates.',
    tech: 'D3.js • React • Node.js',
  },
  {
    title: 'Coral Canvas',
    desc: 'A creative drawing application with generative art capabilities.',
    tech: 'Canvas API • TypeScript • GSAP',
  },
]

export default function OverlayUI() {
  const heroRef = useRef()
  const aboutRef = useRef()
  const skillsRef = useRef()
  const projectsRef = useRef()
  const contactRef = useRef()
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    // Hero: visible at start, fades out when scrolling
    gsap.fromTo(heroRef.current,
      { opacity: 1, y: 0 },
      {
        opacity: 0,
        y: -40,
        scrollTrigger: {
          trigger: '.scroll-container',
          start: 'top top',
          end: '8% top',
          scrub: true,
          onUpdate: (self) => {
            if (self.progress < 0.3) setActiveSection(0)
          },
        },
      }
    )

    // About section: 15% – 35%
    gsap.fromTo(aboutRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.scroll-container',
          start: '15% top',
          end: '20% top',
          scrub: true,
          onUpdate: (self) => {
            if (self.progress > 0.5) setActiveSection(1)
          },
        },
      }
    )
    gsap.to(aboutRef.current, {
      opacity: 0,
      y: -30,
      scrollTrigger: {
        trigger: '.scroll-container',
        start: '30% top',
        end: '35% top',
        scrub: true,
      },
    })

    // Skills section: 35% – 55%
    gsap.fromTo(skillsRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.scroll-container',
          start: '37% top',
          end: '42% top',
          scrub: true,
          onUpdate: (self) => {
            if (self.progress > 0.5) setActiveSection(2)
          },
        },
      }
    )
    gsap.to(skillsRef.current, {
      opacity: 0,
      y: -30,
      scrollTrigger: {
        trigger: '.scroll-container',
        start: '52% top',
        end: '57% top',
        scrub: true,
      },
    })

    // Projects section: 58% – 78%
    gsap.fromTo(projectsRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.scroll-container',
          start: '60% top',
          end: '65% top',
          scrub: true,
          onUpdate: (self) => {
            if (self.progress > 0.5) setActiveSection(3)
          },
        },
      }
    )
    gsap.to(projectsRef.current, {
      opacity: 0,
      y: -30,
      scrollTrigger: {
        trigger: '.scroll-container',
        start: '76% top',
        end: '80% top',
        scrub: true,
      },
    })

    // Contact section: 82% – 100%
    gsap.fromTo(contactRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.scroll-container',
          start: '83% top',
          end: '88% top',
          scrub: true,
          onUpdate: (self) => {
            if (self.progress > 0.5) setActiveSection(4)
          },
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [])

  const sections = ['Surface', 'About', 'Skills', 'Projects', 'Contact']

  return (
    <>
      {/* Hero */}
      <div className="overlay" ref={heroRef}>
        <div className="hero-overlay">
          <h1>Deep Dive</h1>
          <p>Creative Developer Portfolio</p>
          <div className="scroll-hint">↓ Scroll to dive</div>
        </div>
      </div>

      {/* About */}
      <div className="section-overlay" ref={aboutRef}>
        <div className="section-card">
          <h2>About Me</h2>
          <p>{ABOUT_TEXT}</p>
        </div>
      </div>

      {/* Skills */}
      <div className="section-overlay" ref={skillsRef}>
        <div className="section-card">
          <h2>Skills</h2>
          <div className="skills-grid">
            {SKILLS.map((skill) => (
              <div key={skill} className="skill-item">{skill}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="section-overlay" ref={projectsRef}>
        <div className="section-card">
          <h2>Projects</h2>
          <div className="projects-list">
            {PROJECTS.map((project) => (
              <div key={project.title} className="project-item">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="tech">{project.tech}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="section-overlay" ref={contactRef}>
        <div className="section-card">
          <h2>Get in Touch</h2>
          <p>Interested in working together? Let's connect and create something amazing.</p>
          <div className="contact-links">
            <a href="mailto:hello@example.com">Email</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>
      </div>

      {/* Depth indicator dots */}
      <div className="depth-indicator">
        {sections.map((label, i) => (
          <div
            key={label}
            className={`depth-dot ${activeSection === i ? 'active' : ''}`}
            title={label}
          />
        ))}
        <div className="depth-label">DEPTH</div>
      </div>
    </>
  )
}
