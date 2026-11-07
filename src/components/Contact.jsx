import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Opens mailto with pre-filled content
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`mailto:yaswanthkumar7093@gmail.com?subject=${subject}&body=${body}`)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  const contacts = [
    {
      icon: '✉️',
      label: 'Email',
      value: <a href="mailto:yaswanthkumar7093@gmail.com">yaswanthkumar7093@gmail.com</a>,
    },
    {
      icon: '🐙',
      label: 'GitHub',
      value: <a href="https://github.com/yaswanthkumar7093" target="_blank" rel="noreferrer">github.com/yaswanthkumar7093</a>,
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: <a href="https://linkedin.com/in/yaswanthkumar7093" target="_blank" rel="noreferrer">linkedin.com/in/yaswanthkumar7093</a>,
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'India',
    },
  ]

  return (
    <section className="section contact-section" id="contact" ref={ref}>
      <div className="container">
        <div className="reveal">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hi? My inbox is always open!
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info reveal">
            <h3>Contact Details</h3>
            <p>
              I'm currently open to freelance projects, full-time roles, and
              exciting collaborations. Feel free to reach out!
            </p>

            <div className="contact-items">
              {contacts.map(c => (
                <div className="contact-item" key={c.label}>
                  <div className="contact-item-icon">{c.icon}</div>
                  <div>
                    <div className="contact-item-label">{c.label}</div>
                    <div className="contact-item-value">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal" style={{ transitionDelay: '100ms' }}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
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
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {sent && (
                <div className="form-success">
                  ✅ Message ready! Your email client should open shortly.
                </div>
              )}

              <button type="submit" className="btn btn-primary form-submit">
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
