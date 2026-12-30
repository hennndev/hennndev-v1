import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile, text, type Language } from './content'
import { Arrow, Globe, Mail, LinkedIn, Spark } from './Icons'
import Spacewalk from './Spacewalk'
import Brand from './Brand'
import ThemeToggle from './ThemeToggle'
import Work from './Work'
import Splash, { shouldShowIntro } from './Splash'
import Lab from './Lab'
import { Integrations, Process, Toolkit } from './Sections'
import Experience from './Experience'
import { ScrollController, Heading, HeroName, useStill } from './Scroll'
import { motion, useScroll, useTransform } from 'motion/react'
import type { DemoId } from './projects'

const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', timeStyle: 'medium' })

function Clock() {
  const [time, setTime] = useState(() => formatter.format())
  useEffect(() => {
    const timer = setInterval(() => setTime(formatter.format()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="clock mono">
      <Globe /> Indonesia <span className="separator" /> <time>{time} WIB</time>
    </div>
  )
}

const sections = ['home', 'work', 'experience', 'about', 'contact'] as const

function Header({ lang, onChange }: { lang: Language; onChange: (lang: Language) => void }) {
  const t = text[lang]
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('home')
  const menu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const elements = sections.map(id => document.getElementById(id)!)
    function trackSection() {
      const index = elements.filter(el => el.getBoundingClientRect().top <= window.innerHeight * 0.4).length
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(bottom ? 'contact' : sections[Math.max(0, index - 1)])
    }
    trackSection()
    const observer = new ResizeObserver(trackSection)
    observer.observe(document.body)
    window.addEventListener('scroll', trackSection, { passive: true })
    window.addEventListener('resize', trackSection)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', trackSection)
      window.removeEventListener('resize', trackSection)
    }
  }, [])

  return (
    <header
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          menu.current?.focus()
        }
      }}
      onClick={e => {
        if ((e.target as Element).closest('a')) setOpen(false)
      }}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap masthead">
        <Brand />
        <div className="utilities">
          <ThemeToggle lang={lang} />
          <div className="language mono">
            <button lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => onChange('en')}>EN</button>
            <span>/</span>
            <button lang="id" aria-label="Bahasa Indonesia" aria-pressed={lang === 'id'} onClick={() => onChange('id')}>ID</button>
          </div>
          <a href="#contact" className="contact-link pill" aria-current={active === 'contact' ? 'location' : undefined}>{t.contact} <Arrow /></a>
          <button className="menu-button" ref={menu} aria-label="Menu" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
        <nav data-lenis-prevent id="navigation" className={open ? 'open' : ''}>
          {sections.map(id => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{t[id]}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Home({ lang }: { lang: Language }) {
  const t = text[lang]
  return (
    <section className="wrap hero" aria-labelledby="name">
      <div className="hero-main">
        <div className="intro">
          <div className="handwriting greeting">
            <svg aria-hidden="true" viewBox="0 0 34 33" fill="none" stroke="var(--orange)" strokeWidth="3.3" strokeLinecap="round">
              <path d="M3 27l15 .6M9 7l12 12M28 2l1 13" />
            </svg>
            {t.greeting}
          </div>
          <HeroName />
          <p className="description">
            <strong>Software Engineer</strong> {t.owner}{' '}
            <a href={profile.linggatech} target="_blank" rel="noreferrer">Linggatech</a>. {t.description}
          </p>
          <div className="actions">
            <a className="pill primary" href="#work">{t.view} <Arrow direction="down" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
          </div>
        </div>
        <Spacewalk lang={lang} />
      </div>
      <div className="hero-foot">
        <Clock />
        <a className="scroll mono" href="#work" aria-label={t.scroll}>{t.scroll} <Arrow direction="down" /></a>
      </div>
    </section>
  )
}

function About({ lang }: { lang: Language }) {
  const t = text[lang]
  return (
    <section id="about" className="wrap section about">
      <div className="telescope" aria-hidden="true">
        <svg viewBox="0 0 540 430" fill="currentColor">
          <circle cx="259" cy="212" r="177" fill="var(--orange)" />
          <circle cx="259" cy="212" r="177" fill="url(#grain)" style={{ mixBlendMode: 'multiply' }} opacity=".35" />
          <g transform="rotate(-21 257 230)">
            <ellipse cx="257" cy="230" rx="256" ry="65" stroke="currentColor" fill="none" />
            <circle cx="35" cy="197.5" r="6" />
          </g>
          <Spark x={78} y={103} size={35} />
          <Spark x={104} y={81} size={14} />
          <Spark x={456} y={301} size={24} />
          <path d="M386 69l18-15m-8 30 24-8m-47-18 9-21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <img src="/telescope.webp" width="880" height="880" fetchPriority="low" alt="" />
      </div>
      <div>
        <Heading>{t.aboutTitle}</Heading>
        <p>{t.bio}</p>
        <p>{t.background}</p>
        <p>{t.tools}</p>
        <div className="profile-links">
          <a className="inline-link" href={profile.linggatech} target="_blank" rel="noreferrer">Linggatech <Arrow /></a>
          <a className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
        </div>
      </div>
    </section>
  )
}

function Contact({ lang }: { lang: Language }) {
  const t = text[lang]
  const still = useStill()
  const footer = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: footer, offset: ['start end', 'end end'], trackContentSize: true })
  const x = useTransform(scrollYProgress, [0, 1], ['-12%', '0%'])
  const y = useTransform(scrollYProgress, [0, 1], ['72%', '0%'])
  const skewX = useTransform(scrollYProgress, [0, 1], [-18, 0])
  const [status, setStatus] = useState<'copied' | 'error' | null>(null)
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(null), 3000)
    return () => clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer id="contact" ref={footer}>
      <div className="wrap">
        <div className="contact-main">
          <motion.h2 style={still ? undefined : { x, y, skewX }}><a href={`mailto:${profile.email}`}>{t.contact} <Arrow /></a></motion.h2>
          <div className="email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button aria-label={t.copy} title={t.copy} onClick={copyEmail}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
              </svg>
            </button>
            <div role="status">{status && t[status]}</div>
          </div>
        </div>
        <div className="colophon">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href={profile.linggatech} target="_blank" rel="noreferrer">Linggatech <Arrow /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          <a href="#home">{t.top} <Arrow direction="up" /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [intro, setIntro] = useState(shouldShowIntro)
  const finishIntro = useCallback(() => setIntro(false), [])
  const [demo, setDemo] = useState<DemoId>('wms')
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem('language') === 'id' ? 'id' : 'en'
    } catch {
      return 'en'
    }
  })

  useLayoutEffect(() => {
    // Wait until the splash dialog releases the page's scroll lock.
    if (intro) return
    const id = window.location.hash.slice(1)
    if (id && window.scrollY === 0) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    }
  }, [intro])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('language', lang)
    } catch {
      // Browsers that disallow storage can still switch languages for this visit.
    }
  }, [lang])

  return (
    <div id="home">
      <ScrollController intro={intro} />
      {intro && <Splash lang={lang} onFinish={finishIntro} />}
      <a className="skip" href="#main">{text[lang].skip}</a>
      <Header lang={lang} onChange={setLang} />
      <main id="main">
        <Home lang={lang} />
        <Work lang={lang} onDemo={setDemo} />
        <Integrations lang={lang} onDemo={setDemo} />
        <Lab lang={lang} selected={demo} onSelect={setDemo} />
        <Experience lang={lang} />
        <Toolkit lang={lang} />
        <Process lang={lang} />
        <About lang={lang} />
      </main>
      <Contact lang={lang} />
    </div>
  )
}
