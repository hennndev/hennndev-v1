import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from 'motion/react'
import { useStill } from './Scroll'
import { Spark } from './Icons'
import FlightTail from './FlightTail'
import { flightAt, measureRoute, type Route } from './flight'

type Movement = { distance: MotionValue<number>; dx: MotionValue<number>; dy: MotionValue<number> }

function Emblem({ distance, dx, dy }: Movement) {
  // The satellite runs along the same tilted ellipse as the favicon.
  const angle = useTransform(distance, px => px / 225)
  const cx = useTransform(angle, a => 23 + 24 * Math.cos(a))
  const cy = useTransform(angle, a => 23 + 7 * Math.sin(a))
  const trailX = useTransform(dx, v => -64 * v)
  const trailY = useTransform(dy, v => -54 * v)
  const opacity = useTransform(() => Math.min(1, Math.max(0, Math.hypot(dx.get(), dy.get()) * 2 - .65)))
  const radius = useTransform(angle, a => 5.2 + Math.sin(a))
  return (
    <svg viewBox="-3 -1 52 48" fill="none" aria-hidden="true">
      <motion.g style={{ x: trailX, y: trailY, opacity }}>
        <Spark x={14} y={21} size={13} />
        <Spark x={32} y={27} size={7} />
        <circle cx="25" cy="12" r="2.4" fill="var(--orange)" />
      </motion.g>
      <use href="/mark.svg#emblem" />
      <g transform="rotate(-31 23 23)">
        <motion.circle cx={cx} cy={cy} r={radius} fill="var(--orange)" stroke="var(--paper)" strokeWidth="1.5" />
      </g>
    </svg>
  )
}

function FlyingBrand() {
  const dock = useRef<HTMLSpanElement>(null)
  const route = useMotionValue<Route | null>(null)
  const { scrollY, scrollYLength } = useScroll({ trackContentSize: true })
  const distance = useSpring(scrollY, { stiffness: 145, damping: 21, restDelta: .1 })

  useLayoutEffect(() => {
    const anchor = dock.current!
    const sections = Array.from(document.querySelectorAll<HTMLElement>('#main > section:not(.hero), #contact'))
    const measure = () => route.set(measureRoute(anchor, sections))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(anchor)
    observer.observe(document.getElementById('main')!)
    sections.forEach(section => observer.observe(section))
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [route])

  const slide = useTransform(distance, [18, 120], [0, 1])
  const wordX = useTransform(() => -slide.get() * (route.get()?.shift ?? 0))
  const goal = useTransform(() => {
    const layout = route.get()
    const y = scrollY.get()
    const length = scrollYLength.get()
    return layout ? flightAt(y, length, layout) : { x: 0, y: 0, scale: 1 }
  })
  // Spring the actual coordinates so a long navigation jump takes a shortcut.
  const x = useSpring(useTransform(goal, p => p.x), { stiffness: 158, damping: 26 })
  const y = useSpring(useTransform(goal, p => p.y), { stiffness: 250, damping: 27 })
  const scale = useSpring(useTransform(goal, p => p.scale), { stiffness: 215, damping: 30 })
  const dx = useTransform(useVelocity(x), speed => Math.tanh(speed / 1050))
  const dy = useTransform(useVelocity(y), speed => Math.tanh(speed / 860))
  const tilt = useTransform(() => dx.get() * 24 - dy.get() * 13)
  const rotate = useSpring(tilt, { stiffness: 560, damping: 37 })
  const pointerEvents = useTransform(() => {
    const target = goal.get()
    return Math.hypot(target.x - x.get(), target.y - y.get()) > 6 ? 'none' : 'auto'
  })

  return (
    <>
      <span ref={dock} className="brand-dock" aria-hidden="true">
        <FlightTail x={x} y={y} scale={scale} />
        <motion.span className="brand-flight" style={{ x, y, rotate, scale, pointerEvents }}>
          <Emblem distance={distance} dx={dx} dy={dy} />
        </motion.span>
      </span>
      <motion.span style={{ x: wordX }}>hennndev</motion.span>
    </>
  )
}

export default function Brand() {
  const still = useStill()
  return (
    <a href="#home" className="brand">
      {still ? <><img src="/mark.svg" width="46" height="42" alt="" />hennndev</> : <FlyingBrand />}
    </a>
  )
}
