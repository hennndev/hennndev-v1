import { useLayoutEffect, useRef } from 'react'
import { Arrow, Spark } from './Icons'
import { profile, type Language } from './content'
import './splash.css'

const orbit = 'M347 0A347 110 0 1 1 -347 0A347 110 0 1 1 347 0'
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function shouldShowIntro() {
  if (!location.hash || location.hash === '#home') return true
  // A fresh deep link goes straight to its section. A reload still plays the intro.
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  return navigation?.type === 'reload'
}

export default function Splash({ lang, onFinish }: { lang: Language; onFinish: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const reduced = prefersReducedMotion()

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    const timer = window.setTimeout(onFinish, reduced ? 1800 : 2550)
    window.addEventListener('hashchange', onFinish)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', onFinish)
      element.close()
    }
  }, [onFinish, reduced])

  return (
    <dialog ref={dialog} className="splash" aria-label={profile.name} onCancel={onFinish}>
      <div className="wrap splash-head">
        <span className="mono">Software Engineer</span>
        <button className="inline-link" onClick={onFinish}>
          {lang === 'en' ? 'Skip intro' : 'Lewati intro'} <Arrow direction="right" />
        </button>
      </div>
      <div className="splash-art" aria-hidden="true">
        <svg viewBox="-410 -280 820 560" fill="none">
          <defs>
            <clipPath id="sun"><circle r="178" /></clipPath>
            <pattern id="print" width="175" height="175" patternUnits="userSpaceOnUse">
              <image href="/grain.svg" width="175" height="175" />
            </pattern>
          </defs>
          <g className="splash-planet">
            <circle r="178" fill="var(--orange)" />
            <circle r="178" fill="url(#print)" opacity=".42" style={{ mixBlendMode: 'multiply' }} />
            <g clipPath="url(#sun)">
              <circle className="eclipse" r="180" fill="var(--night)" />
            </g>
          </g>
          <g transform="rotate(-26)">
            <path className="flight-path" d={orbit} stroke="currentColor" pathLength="1" />
            <circle r="9" fill="currentColor" cx={reduced ? 347 : 0}>
              {!reduced && (
                <animateMotion dur="1.55s" fill="freeze" path={orbit} calcMode="spline"
                  keyPoints="0;1" keyTimes="0;1" keySplines=".38 0 .33 1" />
              )}
            </circle>
          </g>
          <Spark x={-266} y={-123} size={31} />
          <Spark x={-244} y={-143} size={11} />
          <Spark x={248} y={120} size={39} />
          <Spark x={191} y={-213} size={16} />
          <circle cx="332" cy="-46" r="2.5" fill="currentColor" />
          <circle cx="-201" cy="223" r="3" fill="var(--orange)" />
          <circle cx="-85" cy="-208" r="2.2" fill="currentColor" />
          <circle cx="21" cy="226" r="2" fill="currentColor" />
        </svg>
        <div className="splash-type">
          {[...'hennndev'].map((letter, i) => (
            <span key={i} style={{ animationDelay: `${90 + i * 45}ms` }}>{letter}</span>
          ))}
        </div>
      </div>
      <p className="mono">{profile.name}</p>
    </dialog>
  )
}
