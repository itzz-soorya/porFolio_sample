import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Open mailto with form data (replace with your preferred service)
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.open(`mailto:soorya@example.com?subject=${subject}&body=${body}`)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Let's connect and create something amazing together
        </p>

        <div className="contact-wrapper">
          {/* Info side */}
          <div className="contact-info">
            <h3>Let's Connect 🤝</h3>
            <p>
              I'm always open to new opportunities, collaborations, and
              interesting projects. Whether you have a question or just want
              to say hello — my inbox is always open!
            </p>

            <div className="social-links">
              <a
                href="https://github.com/itzz-soorya"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <span className="social-icon">🐙</span>
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <span className="social-icon">💼</span>
                LinkedIn
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <span className="social-icon">🐦</span>
                Twitter / X
              </a>
              <a
                href="mailto:soorya@example.com"
                className="social-link"
              >
                <span className="social-icon">✉️</span>
                soorya@example.com
              </a>
            </div>
          </div>

          {/* Form side */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project or just say hello..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn-submit">
              {sent ? '✓ Message Opened!' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
