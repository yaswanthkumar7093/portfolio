import { useEffect, useRef } from 'react'

const SKILLS = [
  { icon: '🟢', name: 'Node.js' },
  { icon: '⚛️', name: 'React' },
  { icon: '🚂', name: 'Express.js' },
  { icon: '🍃', name: 'MongoDB' },
  { icon: '🐘', name: 'PostgreSQL' },
  { icon: '🔷', name: 'JavaScript' },
  { icon: '🔵', name: 'TypeScript' },
  { icon: '🧠', name: 'TensorFlow.js' },
  { icon: '🔐', name: 'JWT Auth' },
  { icon: '🐙', name: 'Git & GitHub' },
  { icon: '▲', name: 'Vercel' },
  { icon: '🐳', name: 'Docker' },
  { icon: '⚡', name: 'Vite' },
  { icon: '🎨', name: 'CSS3' },
  { icon: '🗄️', name: 'REST APIs' },
  { icon: '🔄', name: 'WebSockets' },
]

export default function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section skills-section" id="skills" ref={ref}>
      <div className="container">
        <div className="reveal">
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Technologies I work with to build modern, scalable, and secure web applications.
          </p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <div
              className="skill-card reveal"
              key={skill.name}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="skill-icon">{skill.icon}</span>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
