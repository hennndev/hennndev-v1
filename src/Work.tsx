import { useRef, useState } from 'react'
import { Heading, PosterReveal } from './Scroll'
import { Arrow, Spark } from './Icons'
import { text, type Language } from './content'
import { filters, projects, type DemoId, type Project, type Filter } from './projects'

function Poster({ project }: { project: Project }) {
  return (
    <div className={`poster ${project.slug}`} aria-hidden="true">
      <svg className="pattern" viewBox="0 0 600 390">
        {project.slug === 'komplace' && Array.from({ length: 8 }, (_, i) => (
          <ellipse key={i} cx="300" cy="195" rx={215 + i * 10} ry={72 + i * 9} transform="rotate(-23 300 195)" />
        ))}
        {project.slug === 'komed' && Array.from({ length: 17 }, (_, i) => (
          <path key={i} d={`M-5 ${125 + i * 9} L345 195 L610 ${-15 + i * 26}`} />
        ))}
        {project.slug === 'komstore' && Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={80 + i * 10} y={13 + i * 8} width={440 - i * 20} height="390" rx="179" />
        ))}
        {project.slug === 'wms' && Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M-5 ${107 + i * 12} L265 ${238 + i * 12} L605 ${68 + i * 12}`} />
        ))}
        {project.slug === 'pos' && Array.from({ length: 14 }, (_, i) => (
          <ellipse key={i} cx="300" cy="195" rx="92" ry="219" transform={`rotate(${i * 6 + 50} 300 195)`} />
        ))}
        {project.slug === 'shanza' && Array.from({ length: 12 }, (_, i) => (
          <ellipse key={i} cx="300" cy="195" rx="78" ry="202" transform={`rotate(${i * 15} 300 195)`} />
        ))}
        {project.slug === 'migration' && Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M-5 ${65 + i * 10} H115 Q150 ${65 + i * 10} 186 ${99 + i * 10} L414 ${171 + i * 10} Q450 ${205 + i * 10} 485 ${205 + i * 10} H605`} />
        ))}
        {project.slug === 'approval' && Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} cx="275" cy={255 + i * 10} rx="211" ry="45" transform="rotate(17 275 255)" />
        ))}
      </svg>
      <span className="object" />
      <svg className="accents" viewBox="0 0 600 390">
        <Spark x={125} y={110} size={29} />
        <Spark x={146} y={90} size={10} />
        <Spark x={482} y={280} size={38} />
        <circle cx="419" cy="45" r="3.5" fill="currentColor" />
        <circle cx="62" cy="259" r="2.5" fill="currentColor" />
      </svg>
    </div>
  )
}

export default function Work({ lang, onDemo }: { lang: Language; onDemo: (demo: DemoId) => void }) {
  const t = text[lang]
  const [filter, setFilter] = useState<Filter>('all')
  const [selected, setSelected] = useState(0)
  const visible = filter === 'all' ? projects : projects.filter(p => p.company === filter)
  const current = visible[selected]
  const demo = 'demo' in current ? current.slug : null
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  function show(index: number) {
    setSelected(index)
    if (!dialog.current?.open) dialog.current?.showModal()
    dialog.current?.querySelector('.case')?.scrollTo(0, 0)
    title.current?.focus({ preventScroll: true })
  }

  return (
    <section id="work" className="wrap section">
      <div className="section-head">
        <Heading>{t.selected}</Heading>
        <div className="work-shortcuts">
          <a className="inline-link" href="#systems">{t.systems} <Arrow direction="down" /></a>
          <a className="inline-link" href="#lab">{t.lab} <Arrow direction="down" /></a>
        </div>
      </div>
      <div className="project-filters" role="group" aria-label={t.filter}>
        {filters.map(group => {
          const count = group === 'all' ? projects.length : projects.filter(p => p.company === group).length
          return (
            <button type="button" key={group} aria-pressed={filter === group} aria-controls="project-list"
              onClick={() => { setFilter(group); setSelected(0) }}>
              {group === 'all' ? t.all : group}
              <sup className="mono">{String(count).padStart(2, '0')}</sup>
            </button>
          )
        })}
      </div>
      <div className="projects" id="project-list">
        {visible.map((project, index) => (
          <article key={project.slug} className="project">
            <PosterReveal index={index}><Poster project={project} /></PosterReveal>
            <div className="project-info">
              <h3>
                <button type="button" onClick={() => show(index)} aria-haspopup="dialog">
                  {project.name}
                </button>
                <Arrow />
              </h3>
              <p>{project.company} <span>/</span> {project[lang].category}</p>
              <p className="project-summary">{project[lang].summary}</p>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="case-dialog"
        data-lenis-prevent
        aria-labelledby="project-title"
        onClick={event => {
          if (event.target === dialog.current) dialog.current.close()
        }}
      >
        <button type="button" className="close" aria-label={t.close} onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m5 5 14 14M19 5 5 19" />
            </svg>
        </button>
        <div className="case">
          <Poster project={current} />
          <div className="case-body">
            <div className="mono">{current.company} / {current[lang].category}</div>
            <h2 ref={title} tabIndex={-1} id="project-title" aria-live="polite">{current.name}</h2>
            <p>{current[lang].detail}</p>
            <h3 className="mono">{t.contribution}</h3>
            <p>{current[lang].approach}</p>
            <h3 className="mono">{t.stack}</h3>
            <p>{current.stack.join('  ·  ')}</p>
            <div className="case-links">
              {demo && <a href="#lab" className="inline-link" onClick={() => {
                onDemo(demo)
                dialog.current?.close()
              }}>{t.example} <Arrow direction="down" /></a>}
              {current.links.map(link => (
                <a className="inline-link" key={link.url} href={link.url} target="_blank" rel="noreferrer">
                  {link.label === 'visit' || link.label === 'study' ? t[link.label] : link.label} <Arrow />
                </a>
              ))}
            </div>
            <button type="button" className="inline-link next" onClick={() => show((selected + 1) % visible.length)}>
              {t.next} <Arrow direction="right" />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
