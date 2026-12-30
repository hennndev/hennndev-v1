import { useLayoutEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { text, type Language } from './content'
import { Spark } from './Icons'
import { useStill } from './Scroll'

const system = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null

export default function ThemeToggle({ lang }: { lang: Language }) {
  const t = text[lang]
  const still = useStill()
  const [choice, setChoice] = useState(() => typeof document === 'undefined' ? '' : document.documentElement.style.colorScheme)
  const [systemDark, setSystemDark] = useState(!!system?.matches)
  const dark = choice ? choice === 'dark' : systemDark

  useLayoutEffect(() => {
    if (choice || !system) return
    const sync = () => setSystemDark(system.matches)
    sync()
    system.addEventListener('change', sync)
    return () => system.removeEventListener('change', sync)
  }, [choice])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.style.colorScheme = choice
    root.dataset.theme = dark ? 'dark' : 'light'
    const color = getComputedStyle(root).getPropertyValue('--paper').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [choice, dark])

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next = dark ? 'light' : 'dark'
    if (still || !document.startViewTransition) {
      setChoice(next)
    } else {
      const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
      const origin = `${left + width / 2}px ${top + height / 2}px`
      document.documentElement.style.setProperty('--eclipse-origin', origin)
      // Commit the new palette before the browser captures the second frame.
      document.startViewTransition(() => flushSync(() => setChoice(next)))
    }
    try {
      localStorage.setItem('theme', next)
    } catch {
      // The current page still works when storage is blocked.
    }
  }

  return (
    <button type="button" className="theme-toggle" aria-label={t.darkMode} aria-pressed={dark}
      title={dark ? t.switchToLight : t.switchToDark} onClick={toggle}>
      <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <g className="moon">
          <path d="M20.6 14.9A9 9 0 0 1 9.1 3.4a9 9 0 1 0 11.5 11.5Z" />
          <g stroke="none"><Spark x={16.8} y={6.7} size={9} /></g>
        </g>
        <g className="sun">
          <circle cx="12" cy="12" r="4.6" fill="var(--orange)" stroke="none" />
          <path d="M12 1.7v2.2m0 16.2v2.2M1.7 12h2.2m16.2 0h2.2M4.7 4.7l1.6 1.6m11.4 11.4 1.6 1.6m0-14.6-1.6 1.6M6.3 17.7l-1.6 1.6" />
        </g>
      </svg>
    </button>
  )
}
