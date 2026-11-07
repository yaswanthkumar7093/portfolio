import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          {/* Image */}
          <div className="about-image-wrap reveal">
            <div className="about-avatar">
              👨‍💻
              <div className="about-avatar-frame" />
            </div>
            <div className="about-badge">
              <div className="about-badge-icon">🚀</div>
              <div>
                <div className="about-badge-num">2+</div>
                <div className="about-badge-text">Years coding</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="about-text">
            <div className="reveal">
              <p className="section-label">About Me</p>
              <h2 className="section-title">
                Building the web,<br />one commit at a time
              </h2>
            </div>

            <div className="reveal">
              <p>
                I'm <strong>Yaswanth Kumar</strong>, a passionate Full Stack Developer
                from India with a love for building production-ready applications.
                I specialize in the JavaScript/Node.js ecosystem, crafting everything
                from RESTful APIs to AI-integrated systems.
              </p>
              <p>
                My work spans building secure authentication systems, real-time
                AI proctoring engines using TensorFlow.js, job portals with
                role-based access control, and deploying scalable backends on
                cloud platforms like Vercel and Neon PostgreSQL.
              </p>
              <p>
                When I'm not coding, I'm exploring new technologies, contributing
                to open source, and always looking for the next challenge to solve.
              </p>
            </div>

            <div className="about-highlights reveal">
              {[
                { icon: '⚡', title: 'Fast Learner', desc: 'Quickly adapts to new tech' },
                { icon: '🔒', title: 'Security First', desc: 'JWT, bcrypt, RBAC' },
                { icon: '🤖', title: 'AI Integration', desc: 'TensorFlow.js & ML' },
                { icon: '☁️', title: 'Cloud Deploy', desc: 'Vercel & Neon' },
              ].map(h => (
                <div className="about-highlight" key={h.title}>
                  <div className="about-highlight-icon">{h.icon}</div>
                  <h4>{h.title}</h4>
                  <p>{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
