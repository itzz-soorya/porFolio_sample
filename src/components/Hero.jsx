export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">Soorya</h1>
        <p className="hero-title">Creative Full-Stack Developer</p>
        <p className="hero-desc">
          I build immersive web experiences with modern technologies.
          Passionate about clean code, beautiful design, and pushing the
          boundaries of what's possible on the web.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-outline">
            Get in Touch
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="arrow">↓</div>
      </div>
    </section>
  )
}
