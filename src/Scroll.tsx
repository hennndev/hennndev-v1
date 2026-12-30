import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { motion, useScroll, useTransform } from 'motion/react'

const preference = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
function watchPreference(changed: () => void) {
  preference?.addEventListener('change', changed)
  return () => preference?.removeEventListener('change', changed)
}

export function useStill() {
  return useSyncExternalStore(watchPreference, () => !!preference?.matches, () => true)
}

export function ScrollController({ intro }: { intro: boolean }) {
  const still = useStill()
  const { scrollYProgress } = useScroll({ trackContentSize: true })
  useEffect(() => {
    if (intro || still) return

    const lenis = new Lenis({ autoRaf: true, lerp: .095, syncTouch: false })
    const modal = document.querySelector('.case-dialog')
    function syncDialog() {
      if (modal?.hasAttribute('open')) lenis.stop()
      else lenis.start()
    }
    const observer = new MutationObserver(syncDialog)
    if (modal) observer.observe(modal, { attributes: true, attributeFilter: ['open'] })
    syncDialog()

    // Resolve after React has closed the case dialog and updated the selected demo.
    function followLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || !link.hash || link.target || link.hasAttribute('download')) return
      const target = document.getElementById(link.hash.slice(1))
      if (!target) return
      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      syncDialog()
      lenis.resize()
      if (event.detail === 0) {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
      lenis.scrollTo(target, {
        duration: Math.min(1.55, .65 + Math.abs(target.getBoundingClientRect().top) / 4500),
        easing: t => 1 - (1 - t) ** 4,
      })
    }
    const resetInertia = () => lenis.reset()
    window.addEventListener('popstate', resetInertia)
    document.addEventListener('click', followLink)
    return () => {
      window.removeEventListener('popstate', resetInertia)
      document.removeEventListener('click', followLink)
      observer.disconnect()
      lenis.destroy()
    }
  }, [intro, still])

  return still ? null : <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
}

export function Heading({ children, id }: { children: ReactNode; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end 70%'], trackContentSize: true })
  const y = useTransform(scrollYProgress, [0, 1], ['108%', '0%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [8, 0])
  const scale = useTransform(scrollYProgress, [.36, .83, 1], [.2, 1.48, 1])
  return (
    <h2 id={id} className="kinetic-title" ref={ref}>
      <motion.span style={still ? undefined : { y, rotate }}>
        {children}<motion.span className="period" aria-hidden="true" style={still ? undefined : { scale }} />
      </motion.span>
    </h2>
  )
}

export function HeroName() {
  const still = useStill()
  const { scrollY } = useScroll()
  const spread = useTransform(scrollY, [0, 460], [1, 1.13])
  const tilt = useTransform(scrollY, [0, 460], [0, -7])
  const y = useTransform(scrollY, [0, 460], [0, -42])
  const dotY = useTransform(scrollY, [0, 350], ['0%', '-420%'])
  const dotScale = useTransform(scrollY, [0, 350], [1, 2.6])
  return (
    <motion.h1 id="name" style={still ? undefined : { scaleX: spread, rotate: tilt, y }}>
      Hendra<motion.span className="period" aria-hidden="true" style={still ? undefined : { y: dotY, scale: dotScale }} />
    </motion.h1>
  )
}

export function PosterReveal({ children, index }: { children: ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'], trackContentSize: true })
  const delay = index % 3 * .029
  const clipPath = useTransform(scrollYProgress, [delay, .26 + delay], ['inset(15% 45% 12% 45% round 45%)', 'inset(0% 0% 0% 0% round 0%)'])
  const rotate = useTransform(scrollYProgress, [0, .32, .72, 1], [index % 2 ? -9 : 9, 0, 0, -3])
  const y = useTransform(scrollYProgress, [0, .33, .75, 1], [72, 0, 0, -22])
  return (
    <div ref={ref} className="print-frame">
      <motion.div style={still ? undefined : { y, rotate, clipPath }}>{children}</motion.div>
    </div>
  )
}
