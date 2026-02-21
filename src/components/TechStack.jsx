const CATEGORIES = [
  {
    name: 'Frontend',
    icon: '🎨',
    skills: [
      'React', 'Next.js', 'JavaScript', 'TypeScript',
      'HTML5', 'CSS3 / SASS', 'Tailwind CSS', 'GSAP',
      'Three.js',
    ],
  },
  {
    name: 'Backend',
    icon: '⚙️',
    skills: [
      'Node.js', 'Express.js', 'Python',
      'REST APIs', 'GraphQL',
    ],
  },
  {
    name: 'Database',
    icon: '🗄️',
    skills: [
      'MongoDB', 'PostgreSQL', 'Firebase',
      'Redis', 'Supabase',
    ],
  },
  {
    name: 'Tools & DevOps',
    icon: '🛠️',
    skills: [
      'Git / GitHub', 'VS Code', 'Docker',
      'Figma', 'Linux', 'Postman', 'Vercel',
    ],
  },
]

export default function TechStack() {
  return (
    <section id="techstack" className="section">
      <div className="section-inner">
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-subtitle">
          Technologies and tools I work with daily
        </p>

        <div className="tech-categories">
          {CATEGORIES.map((cat) => (
            <div key={cat.name} className="tech-category">
              <div className="tech-category-name">
                <span className="icon">{cat.icon}</span>
                {cat.name}
              </div>
              <div className="tech-items">
                {cat.skills.map((skill) => (
                  <span key={skill} className="tech-item">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
