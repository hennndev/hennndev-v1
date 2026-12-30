import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useStill } from './Scroll'
import { Spark } from './Icons'
import type { Language } from './content'

const origin = { x: 0, y: 0 }

function cable({ x, y }: typeof origin) {
  // The first control point follows the backpack. The loop stays anchored to the page.
  return `M${475 + x} ${324 + y}
    C${505 + x} ${385 + y} 588 455 653 408
    C705 370 658 306 618 337
    C566 378 642 484 897 344
    S1290 250 1800 375`
}

export default function Spacewalk({ lang }: { lang: Language }) {
  const still = useStill()
  const { scrollY } = useScroll()
  const spin = useTransform(scrollY, [0, 850], [0, 42])
  const zoom = useTransform(scrollY, [0, 850], [1, 1.32])
  const drift = useTransform(scrollY, [0, 850], [0, 155])
  const [offset, setOffset] = useState(origin)
  const [dragging, setDragging] = useState(false)
  const start = useRef(origin)
  const art = useRef<SVGSVGElement>(null)
  const frame = useRef(0)
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function begin(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return
    cancelAnimationFrame(frame.current)
    event.currentTarget.setPointerCapture(event.pointerId)
    start.current = { x: event.clientX, y: event.clientY }
    setDragging(true)
  }

  function drag(event: PointerEvent<HTMLButtonElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const matrix = art.current!.getScreenCTM()
    if (!matrix) return
    const delta = new DOMPoint(event.clientX - start.current.x, event.clientY - start.current.y, 0, 0)
    const { x: dx, y: dy } = delta.matrixTransform(matrix.inverse())
    const distance = Math.max(1, Math.hypot(dx, dy) / 106)
    setOffset({ x: dx / distance, y: dy / distance })
  }

  function driftBack(position: typeof origin, impulse = 0) {
    cancelAnimationFrame(frame.current)
    if (reduced()) {
      setOffset(impulse && offset === origin ? { x: -32, y: -24 } : origin)
      return
    }
    const started = performance.now()
    function tick(now: number) {
      // Damped spring in seconds, independent of the display refresh rate.
      const t = (now - started) / 1000
      if (t >= 1.2) {
        setOffset(origin)
        return
      }
      const decay = Math.exp(-5 * t)
      const wave = Math.sin(9 * t)
      const scale = decay * (Math.cos(9 * t) + (5 / 9) * wave)
      setOffset({ x: position.x * scale, y: position.y * scale - impulse * decay * wave })
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }

  function release() {
    setDragging(false)
    driftBack(offset)
  }

  return (
    <div className={`spacewalk${dragging ? ' dragging' : ''}`}>
      <motion.div className="drift" style={still ? undefined : { rotate: spin, y: drift, scale: zoom }}>
        <svg ref={art} className="scene" viewBox="0 0 640 600" fill="currentColor" aria-hidden="true">
          <defs>
            <pattern id="grain" width="175" height="175" patternUnits="userSpaceOnUse">
              <image href="/grain.svg" width="175" height="175" />
            </pattern>
          </defs>
          <g className="planet">
            <circle cx="328" cy="246" r="182" fill="var(--orange)" />
            <circle cx="328" cy="246" r="182" fill="url(#grain)" opacity=".35" style={{mixBlendMode: 'multiply'}} />
          </g>
          <g className="orbit" transform="rotate(-27 323 300)">
            <ellipse cx="323" cy="300" rx="346" ry="120" fill="none" stroke="currentColor" opacity=".7" strokeWidth=".9" />
            <circle cx="23.35" cy="240" r="8.4" />
            <circle cx="622.65" cy="360" r="6" fill="var(--orange)" />
          </g>
          <path
            d={cable(offset)}
            fill="none" stroke="currentColor" strokeWidth="3.5"
          />
          <Spark x={108} y={139} size={39} />
          <Spark x={85} y={163} size={13} />
          <Spark x={552} y={76} size={23} />
          <Spark x={415} y={493} size={27} />
          <circle cx="368" cy="30" r="2.8" />
          <circle cx="593" cy="298" r="2.4" />
          <circle cx="75" cy="285" r="2" />
          <circle cx="367" cy="543" r="2" />
          <circle cx="482" cy="477" r="3" />
          <circle cx="153" cy="539" r="3.1" />
          <g transform={`translate(${offset.x} ${offset.y}) rotate(${offset.x / 12 + offset.y / 10} 475 324)`}>
            <image className="astronaut" href="/astronaut.webp" x="126" y="76" width="440" height="440" />
          </g>
        </svg>
        <button
          type="button"
          className="drag-zone"
          aria-label={lang === 'en' ? 'Move the astronaut' : 'Gerakkan astronaut'}
          onPointerDown={begin}
          onPointerMove={drag}
          onLostPointerCapture={release}
          onClick={(event) => {
            if (event.detail === 0 || Math.hypot(event.clientX - start.current.x, event.clientY - start.current.y) < 5) {
              driftBack(origin, 87)
            }
          }}
        />
      </motion.div>
      <div aria-hidden="true" className="drag-note handwriting">
        <svg width="67" height="40" viewBox="0 0 67 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M65 33C45 39 31 32 31 23C31 13 41 17 38 23C31 38 10 19 4 5M3 17 3 3 16 9" />
        </svg>
        {lang === 'en' ? 'drag me' : 'tarik aku'}
      </div>
    </div>
  )
}
