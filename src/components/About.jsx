export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Diving deep into code, creating waves of innovation
        </p>

        <div className="about-content">
          <div className="about-image">🧑‍💻</div>

          <div className="about-text">
            <h3>Who I Am</h3>
            <p>
              I'm a passionate full-stack developer who loves building
              immersive, interactive web experiences. With a strong foundation
              in modern JavaScript frameworks and a keen eye for design, I
              bring ideas to life through clean, efficient code.
            </p>
            <p>
              When I'm not coding, I'm exploring new technologies, contributing
              to open-source projects, and constantly pushing myself to learn
              and grow. I believe in creating software that not only works
              flawlessly but also delights users.
            </p>

            <div className="about-stats">
              <div className="stat">
                <span>10+</span>
                <p>Projects Built</p>
              </div>
              <div className="stat">
                <span>8+</span>
                <p>Technologies</p>
              </div>
              <div className="stat">
                <span>∞</span>
                <p>Lines of Code</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
