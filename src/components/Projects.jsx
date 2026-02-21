const PROJECTS = [
  {
    title: 'Ocean Explorer',
    desc: 'An interactive 3D ocean simulation featuring realistic water physics, marine life animations, and immersive underwater exploration.',
    tech: ['Three.js', 'React', 'WebGL', 'GSAP'],
    emoji: '🌊',
    github: 'https://github.com/itzz-soorya',
    live: '#',
  },
  {
    title: 'Data Depths Dashboard',
    desc: 'A real-time data visualization dashboard with animated charts, live metrics, and customizable widgets for monitoring key performance indicators.',
    tech: ['React', 'D3.js', 'Node.js', 'MongoDB'],
    emoji: '📊',
    github: 'https://github.com/itzz-soorya',
    live: '#',
  },
  {
    title: 'DevFlow',
    desc: 'A developer productivity platform with project management, code snippet sharing, and team collaboration tools built for modern development workflows.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    emoji: '🚀',
    github: 'https://github.com/itzz-soorya',
    live: '#',
  },
  {
    title: 'Coral Canvas',
    desc: 'A creative generative art application that lets users create unique visual masterpieces using algorithmic art techniques and interactive controls.',
    tech: ['Canvas API', 'TypeScript', 'GSAP'],
    emoji: '🎨',
    github: 'https://github.com/itzz-soorya',
    live: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A collection of things I've built and contributed to
        </p>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <div key={project.title} className="project-card">
              <div className="project-thumb">{project.emoji}</div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ↗ GitHub
                  </a>
                  {project.live !== '#' && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ◉ Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
