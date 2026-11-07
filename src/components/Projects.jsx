import { useEffect, useRef } from 'react'

const PROJECTS = [
  {
    featured: true,
    icon: '🤖',
    title: 'AI Live Proctoring Examination System',
    desc: 'A production-ready AI-powered proctoring system using TensorFlow.js BlazeFace for real-time face detection, JWT authentication, role-based access (student/admin), exam management, and live cheating alert resolution.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'TensorFlow.js', 'JWT', 'Vercel', 'Neon'],
    github: 'https://github.com/yaswanthkumar7093/AI-Live-Proctoring-Examination-System',
    live: 'https://ai-proctoring-backend.vercel.app',
  },
  {
    icon: '💼',
    title: 'Job Portal',
    desc: 'Full-stack job portal connecting job seekers and recruiters with role-based dashboards, job CRUD, application tracking with status updates, and admin controls.',
    tags: ['React', 'Vite', 'Node.js', 'MongoDB', 'JWT', 'REST API'],
    github: 'https://github.com/yaswanthkumar7093',
    live: null,
  },
  {
    icon: '🔐',
    title: 'JWT Auth Boilerplate',
    desc: 'Secure, production-ready authentication system with bcrypt hashing, JWT tokens, refresh token rotation, and role-based middleware for Express APIs.',
    tags: ['Node.js', 'Express', 'JWT', 'bcryptjs', 'PostgreSQL'],
    github: 'https://github.com/yaswanthkumar7093',
    live: null,
  },
]

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const featured = PROJECTS.filter(p => p.featured)
  const regular = PROJECTS.filter(p => !p.featured)

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        <div className="reveal">
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Real-world applications I've designed, built, and deployed — from AI systems to full-stack platforms.
          </p>
        </div>

        <div className="projects-grid">
          {/* Featured card */}
          {featured.map(p => (
            <div className="project-card project-featured reveal" key={p.title}>
              <div className="project-visual">{p.icon}</div>
              <div className="project-content">
                <div className="project-top">
                  <h3 className="project-title">{p.title}</h3>
                  <div className="project-links">
                    <a href={p.github} target="_blank" rel="noreferrer" className="project-link" title="GitHub">
                      <GitHubIcon />
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="project-link" title="Live Demo">
                        <ExternalIcon />
                      </a>
                    )}
                  </div>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(t => <span className="project-tag" key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}

          {/* Regular cards */}
          {regular.map((p, i) => (
            <div
              className="project-card reveal"
              key={p.title}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="project-top">
                <div className="project-icon">{p.icon}</div>
                <div className="project-links">
                  <a href={p.github} target="_blank" rel="noreferrer" className="project-link" title="GitHub">
                    <GitHubIcon />
                  </a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="project-link" title="Live Demo">
                      <ExternalIcon />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span className="project-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
