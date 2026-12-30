import { useLayoutEffect, useRef } from 'react'
import { cancelFrame, frame, type MotionValue } from 'motion/react'

type Point = { x: number; y: number }
type Sample = Point & { time: number }
const lifetime = 420

const pair = (x: number, y: number) => `${x.toFixed(2)} ${y.toFixed(2)}`

function curve(points: Point[]) {
  let d = pair(points[0].x, points[0].y)
  for (let i = 0; i < points.length - 1; i++) {
    const p = points[i]
    const next = points[i + 1]
    d += `Q${pair(p.x, p.y)} ${pair((p.x + next.x) / 2, (p.y + next.y) / 2)}`
  }
  const end = points[points.length - 1]
  return d + `L${pair(end.x, end.y)}`
}

// Trace the actual spring positions, newest first, so the tail bends through turns.
export function traceTail(samples: Sample[], now: number, scale: number, limit: number) {
  const left: Point[] = []
  const right: Point[] = []
  const gap = 12 * scale
  let distance = 0
  let point = samples[0]
  for (let i = 1; i < samples.length; i++) {
    const next = samples[i]
    const dx = next.x - point.x
    const dy = next.y - point.y
    const length = Math.hypot(dx, dy)
    if (length < .5) continue
    if (distance + length > gap) {
      const start = Math.max(0, gap - distance)
      const x = point.x + dx * start / length
      const y = point.y + dy * start / length
      const age = Math.max((now - point.time) / lifetime, (distance + start) / limit)
      const width = 2 * Math.sqrt(scale) * (1 - age) / length
      left.push({ x: x - dy * width, y: y + dx * width })
      right.push({ x: x + dy * width, y: y - dx * width })
    }
    if (distance + length >= limit) {
      const t = (limit - distance) / length
      point = { x: point.x + dx * t, y: point.y + dy * t, time: next.time }
      break
    }
    distance += length
    point = next
  }
  if (!right.length) return ''
  left.push(point)
  right.push(point)
  return `M${curve(left)}L${curve(right.reverse())}Z`
}

type TailProps = { x: MotionValue<number>; y: MotionValue<number>; scale: MotionValue<number> }

export default function FlightTail({ x, y, scale }: TailProps) {
  const path = useRef<SVGPathElement>(null)

  useLayoutEffect(() => {
    const line = path.current!
    const samples: Sample[] = []
    function draw({ timestamp }: { timestamp: number }) {
      while (samples.length && timestamp - samples[samples.length - 1].time >= lifetime) samples.pop()
      if (x.get() !== samples[0]?.x || y.get() !== samples[0]?.y) {
        samples.unshift({ x: x.get(), y: y.get(), time: timestamp })
      }
      const limit = Math.min(440, window.innerWidth * .48)
      const d = traceTail(samples, timestamp, scale.get(), limit)
      line.setAttribute('d', d)
      if (d) frame.render(draw)
    }
    const schedule = () => frame.render(draw)
    const stopX = x.on('change', schedule)
    const stopY = y.on('change', schedule)
    return () => {
      stopX()
      stopY()
      cancelFrame(draw)
    }
  }, [x, y, scale])

  return (
    <svg className="brand-tail" width="1" height="1" aria-hidden="true">
      <path ref={path} fill="var(--orange)" stroke="var(--paper)" strokeOpacity=".7" strokeWidth="1.5" strokeLinejoin="round" paintOrder="stroke" />
    </svg>
  )
}
