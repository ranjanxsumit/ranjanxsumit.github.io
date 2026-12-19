import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import NetworkCanvas from './NetworkCanvas'
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MoonIcon, PinIcon, SunIcon, XIcon } from './icons'
import {
  amd,
  certificates,
  earlier,
  education,
  mentoring,
  moreProjects,
  principles,
  profile,
  projects,
  reliability,
  skills,
  stats,
  workProcess,
} from './data'

const NAV = [
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Work' },
  { id: 'reliability', label: 'Reliability' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const SECTIONS = [{ id: 'top', label: 'Intro' }, ...NAV]

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        let order = 0
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          el.style.setProperty('--d', `${Math.min(order++, 8) * 90}ms`)
          el.classList.add('in')
          io.unobserve(el)
        }
      },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    const observeAll = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el))
    observeAll()
    const mo = new MutationObserver(observeAll)
    mo.observe(document.getElementById('root')!, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

function useActiveSection() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('transform', `scaleX(${max > 0 ? window.scrollY / max : 0})`)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return <div ref={bar} className="scroll-progress" aria-hidden />
}

function Ambient({ active }: { active: string }) {
  return (
    <div className="ambient" data-section={active} aria-hidden>
      <span className="blob blob-a" />
      <span className="blob blob-b" />
    </div>
  )
}

function SectionRail({ active }: { active: string }) {
  return (
    <nav className="rail" aria-label="Sections">
      {SECTIONS.map((s, i) => (
        <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : ''} aria-label={s.label}>
          <span className="rail-label">
            <em>{String(i + 1).padStart(2, '0')}</em> {s.label}
          </span>
          <span className="rail-dot" />
        </a>
      ))}
    </nav>
  )
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  const index = SECTIONS.findIndex((s) => s.id === id) + 1
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section-head reveal from-left">
          <span className="eyebrow">
            <b>{String(index).padStart(2, '0')}</b> {eyebrow}
          </span>
          <h2>
            <span className="h2-inner">{title}</span>
          </h2>
        </header>
        {children}
      </div>
    </section>
  )
}

type Theme = 'dark' | 'light'

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) ?? 'dark')

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      localStorage.setItem('theme', next)
      setTheme(next)
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply()
      return
    }
    const x = e.clientX
    const y = e.clientY
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    doc.startViewTransition(() => flushSync(apply)).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

function Nav({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo" aria-label="Back to top">
          <span className="logo-mark">
            <img src={profile.photo} alt="" />
          </span>
          <span className="logo-name">{profile.name}</span>
        </a>
        <div className="nav-links">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
              {n.label}
            </a>
          ))}
        </div>
        <div className="nav-social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={profile.x} target="_blank" rel="noreferrer" aria-label="X">
            <XIcon size={16} />
          </a>
          <span className="nav-sep" aria-hidden />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header id="top" className="hero">
      <NetworkCanvas />
      <div className="hero-glow" aria-hidden />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="badge reveal">
            <span className="status-dot" aria-hidden />
            <span>Always available</span>
            <span className="badge-sep" />
            <span className="badge-loc">
              <PinIcon /> {profile.location}
            </span>
          </div>
          <h1 className="reveal">
            Hi, I'm <span className="hero-name">{profile.name}</span>.
          </h1>
          <div className="role reveal">
            <span className="role-title">{profile.role}</span>
            <span className="role-at">at</span>
            <span className="role-company">{profile.company}</span>
          </div>
          <ol className="flow reveal from-left" aria-label="How I approach problems">
            {profile.flow.map((s, i) => (
              <li key={s.label} title={s.hint} style={{ '--i': i } as CSSProperties}>
                {s.label}
              </li>
            ))}
          </ol>
          <p className="tagline gradient-text reveal">{profile.headline}</p>
          <p className="lead reveal">{profile.intro}</p>
          <ul className="focus reveal" aria-label="Focus areas">
            {profile.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="cta reveal">
            <a href="#approach" className="btn primary">
              How I work
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn ghost">
              <DownloadIcon size={16} /> Resume
            </a>
            <a href={`mailto:${profile.email}`} className="btn ghost">
              <MailIcon size={16} /> Get in touch
            </a>
          </div>
        </div>

        <div className="hero-photo reveal from-right">
          <div className="photo-frame">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
          </div>
          <div className="terminal" aria-label="Quick summary">
            <div className="terminal-bar">
              <span />
              <span />
              <span />
              <em>~/sumit</em>
            </div>
            <pre>
              <code>
                <span className="t-prompt">$</span> cat focus.txt{'\n'}
                <span className="t-out">agentic AI · LLM tool calling</span>
                {'\n'}
                <span className="t-out">anomaly detection · forecasting</span>
                {'\n'}
                <span className="t-prompt">$</span> git log --author=sumit | wc -l{'\n'}
                <span className="t-accent">1,100+ commits · 350K+ lines</span> <span className="cursor" />
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="stats reveal from-left">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}

function JobHead({ company, role, period, location }: { company: string; role: string; period: string; location: string }) {
  return (
    <div className="job-head">
      <div>
        <h3>{company}</h3>
        <p className="job-role">{role}</p>
      </div>
      <div className="job-meta">
        <span>{period}</span>
        <span className="muted">{location}</span>
      </div>
    </div>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="job-stack">
      {items.map((s) => (
        <span key={s} className="chip">
          {s}
        </span>
      ))}
    </div>
  )
}

function Work() {
  return (
    <Section id="work" eyebrow="Experience" title="Industry problems I've worked on">
      <div className="timeline">
        <article className="job reveal from-left">
          <JobHead {...amd} />
          <p className="job-summary">{amd.summary}</p>

          <div className="contribution reveal zoom">
            <div className="contribution-metrics">
              {amd.contribution.metrics.map((m) => (
                <div key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
            <div className="lang-bar" role="img" aria-label="Languages by lines added">
              {amd.contribution.languages.map((l) => (
                <span key={l.name} style={{ width: `${l.share}%`, background: l.color }} />
              ))}
            </div>
            <div className="lang-legend">
              {amd.contribution.languages.map((l) => (
                <span key={l.name}>
                  <i style={{ background: l.color }} /> {l.name} <em>{l.share}%</em>
                </span>
              ))}
            </div>
            <p className="contribution-caption">{amd.contribution.caption}</p>
          </div>

          <section className="spotlight reveal from-right" aria-labelledby="spotlight-title">
            <div className="spotlight-head">
              <span className="spotlight-label">{amd.spotlight.label}</span>
              <h3 id="spotlight-title">{amd.spotlight.title}</h3>
            </div>
            <div className="spotlight-story">
              <div>
                <p className="pillar-label">The industry problem</p>
                <p className="muted">{amd.spotlight.problem}</p>
              </div>
              <div>
                <p className="pillar-label">The idea</p>
                <p>{amd.spotlight.idea}</p>
              </div>
            </div>
            <div className="spotlight-points">
              {amd.spotlight.points.map((p) => (
                <div key={p.title} className="spotlight-point">
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
            <div className="tags">
              {amd.spotlight.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </section>

          <div className="pillars">
            {amd.pillars.map((pillar, i) => (
              <section key={pillar.title} className={`pillar reveal ${i % 2 ? 'from-right' : 'from-left'}`}>
                <div className="pillar-intro">
                  <span className="pillar-index">Product area {String(i + 1).padStart(2, '0')}</span>
                  <h3>{pillar.title}</h3>
                  <p className="pillar-label">The industry gap</p>
                  <p className="muted">{pillar.gap}</p>
                  <p className="pillar-label">The approach I designed</p>
                  <p className="pillar-vision">{pillar.useCase}</p>
                </div>
                <div className="features">
                  <p className="features-label">What I designed and shipped</p>
                  {pillar.features.map((f) => (
                    <div key={f.title} className="feature reveal zoom">
                      <h4>{f.title}</h4>
                      <p>{f.body}</p>
                      <div className="tags">
                        {f.tags.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <Chips items={amd.stack} />
        </article>

        {earlier.map((job) => (
          <article key={job.company} className="job reveal from-right">
            <JobHead {...job} />
            <p className="job-summary">{job.summary}</p>
            <Chips items={job.stack} />
          </article>
        ))}
      </div>
    </Section>
  )
}

function Approach() {
  return (
    <Section id="approach" eyebrow="How I work" title="From a team's real problem to a system in production">
      <ol className="process">
        {workProcess.map((p, i) => (
          <li key={p.step} className="process-step reveal from-left">
            <span className="process-index">{String(i + 1).padStart(2, '0')}</span>
            <h3>{p.step}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ol>
      <div className="principles-block reveal from-left">
        <h3>Design principles I hold to</h3>
        <div className="principles">
          {principles.map((p) => (
            <div key={p.title} className="principle reveal zoom">
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mentoring reveal from-right">
        <div className="mentoring-intro">
          <span className="mentoring-label">Mentoring &amp; learning</span>
          <h3>{mentoring.title}</h3>
          <p>{mentoring.body}</p>
        </div>
        <ol className="mentoring-points">
          {mentoring.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

function Reliability() {
  return (
    <Section id="reliability" eyebrow="Reliability" title="Owning it in production">
      <p className="section-intro reveal from-left">{reliability.intro}</p>
      <div className="reliability">
        <ol className="incident">
          {reliability.incident.map((s, i) => (
            <li key={s.step} className="incident-step reveal from-left">
              <span className="incident-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{s.step}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="delivery reveal from-right">
          <h3>{reliability.delivery.title}</h3>
          <p className="muted">{reliability.delivery.body}</p>
          <ul>
            {reliability.delivery.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <div className="tags">
            {reliability.tools.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Side projects" title="Things I've built on my own">
      <div className="projects">
        {projects.map((p, i) => (
          <article key={p.name} className={`project reveal ${i % 2 ? 'from-right' : 'from-left'}`}>
            <a href={p.live ?? p.repo} target="_blank" rel="noreferrer" className="project-shot">
              <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
            </a>
            <div className="project-body">
              <h3>{p.name}</h3>
              <p className="project-blurb">{p.blurb}</p>
              <ul>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">
                    Live demo <ArrowIcon size={14} />
                  </a>
                )}
                <a href={p.repo} target="_blank" rel="noreferrer">
                  <GitHubIcon size={14} /> Source
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="more reveal from-right">
        <h3>More on GitHub</h3>
        <ul className="more-list">
          {moreProjects.map((p) => (
            <li key={p.name}>
              <a href={p.live ?? p.repo} target="_blank" rel="noreferrer" className="more-item">
                <div>
                  <strong>{p.name}</strong>
                  <span>{p.note}</span>
                </div>
                <div className="more-tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                  <ArrowIcon size={14} />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="What I work with">
      <div className="skills">
        {skills.map((g, i) => (
          <div key={g.group} className={`skill-group reveal ${i % 2 ? 'from-right' : 'from-left'}`}>
            <h3>{g.group}</h3>
            <div className="chips">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education & certificates">
      <div className="edu-grid">
        <div className="edu-list">
          {education.map((e) => (
            <div key={e.school} className="edu reveal from-left">
              <div className="edu-top">
                <h3>{e.school}</h3>
                <span className="muted mono">{e.period}</span>
              </div>
              <p className="edu-degree">{e.degree}</p>
              <p className="muted">
                {e.detail} · {e.location}
              </p>
            </div>
          ))}
        </div>
        <div className="certs reveal from-right">
          <h3>Certificates</h3>
          <ul>
            {certificates.map((c) => (
              <li key={c.name}>
                <a href={c.url} target="_blank" rel="noreferrer">
                  {c.name} <ArrowIcon size={13} />
                </a>
              </li>
            ))}
          </ul>
          <p className="certs-note">Verified certifications from freeCodeCamp</p>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-card section-head reveal from-right">
          <span className="eyebrow">
            <b>{String(SECTIONS.length).padStart(2, '0')}</b> Contact
          </span>
          <h2>
            <span className="h2-inner">Let's solve something meaningful together.</span>
          </h2>
          <p className="lead">
            I enjoy sitting with a team, understanding what really gets in their way, and working out together where AI
            and software can help. If that sounds like your team, I'd love to talk.
          </p>
          <a href={`mailto:${profile.email}`} className="contact-email">
            {profile.email} <ArrowIcon size={22} />
          </a>
          <div className="contact-social">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn ghost">
              <LinkedInIcon size={16} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn ghost">
              <GitHubIcon size={16} /> GitHub
            </a>
            <a href={profile.x} target="_blank" rel="noreferrer" className="btn ghost">
              <XIcon size={15} /> X
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  const active = useActiveSection()
  return (
    <>
      <ScrollProgress />
      <Ambient active={active} />
      <SectionRail active={active} />
      <Nav active={active} />
      <main>
        <Hero />
        <Approach />
        <Work />
        <Reliability />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>
    </>
  )
}
