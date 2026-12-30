type Crossing = { start: number; end: number; gap: number; bend: number }

export type Route = {
  originX: number; originY: number; shift: number
  edge: number; span: number; sway: number; scale: number
  bottom: number; crossings: Crossing[]
}

// Measure the stationary layout only on resize, including changes to the project grid.
export function measureRoute(dock: HTMLElement, sections: HTMLElement[]): Route {
  const { left, top, width, height } = dock.getBoundingClientRect()
  const margin = dock.parentElement!.getBoundingClientRect().left
  const originY = top + height / 2
  const edge = margin - Math.min(68, margin / 2)
  // Include the satellite even when the emblem is tilted.
  const orbit = width * 62 / 52
  const view = window.innerHeight
  const bottom = view - Math.min(76, view * .1)
  const ceiling = 2 * originY + Math.min(92, view * .12)
  const crossings: Crossing[] = []

  function addGap(gap: number, bend: number) {
    const start = Math.max(154, gap - bottom)
    const end = gap - ceiling
    const previous = crossings.at(-1)
    // Leave enough room for a rounded turn between successive passes.
    if (end - start < 130 || (previous && start - previous.end < view * .29)) return
    crossings.push({ start, end, gap, bend })
  }

  for (const section of sections) {
    const rect = section.getBoundingClientRect()
    if (!rect.height) continue
    const padding = parseFloat(getComputedStyle(section).paddingTop)
    const previous = section.previousElementSibling
    const inset = padding || (previous && -parseFloat(getComputedStyle(previous).paddingBottom)) || 0
    addGap(rect.top + window.scrollY + inset * .45, Math.abs(inset) * .24)

    const grid = section.querySelector('.projects')
    if (grid) {
      const gap = parseFloat(getComputedStyle(grid).rowGap) || 0
      let lastRow = 0
      for (const card of grid.children) {
        const row = card.getBoundingClientRect().top + window.scrollY
        if (lastRow && row > lastRow) addGap(row - gap / 2, 3)
        lastRow = row
      }
    }
    for (const row of section.querySelectorAll('.role')) {
      const box = row.getBoundingClientRect()
      if (box.height) addGap(box.top + window.scrollY, 4)
    }
  }

  return {
    originX: left + width / 2, originY, edge, bottom, crossings,
    span: document.documentElement.clientWidth - 2 * edge,
    shift: (dock.nextElementSibling as HTMLElement).offsetLeft - dock.parentElement!.offsetLeft,
    scale: orbit ? Math.min(1, margin / orbit) : 1,
    sway: Math.max(0, Math.min(24, (margin - orbit) / 2)),
  }
}

const ease = (t: number) => t * t * (3 - 2 * t)

// The logo crosses in document space, then banks down the opposite viewport edge.
export function flightAt(scroll: number, length: number, route: Route) {
  const { crossings, originX, originY, edge, span, sway, bottom, scale } = route
  const position = Math.max(0, Math.min(scroll, length))
  let index = 0
  while (index < crossings.length && crossings[index].end < position) index++
  const direction = index % 2 === 0 ? 1 : -1
  const next = crossings[index]
  if (next && position >= next.start) {
    const t = (position - next.start) / (next.end - next.start)
    const x = direction > 0 ? ease(t) : 1 - ease(t)
    return {
      x: edge + span * x - originX,
      y: next.gap - position + direction * next.bend * Math.sin(t * 2 * Math.PI) - originY,
      scale: scale + (.9 - scale) * Math.sin(t * Math.PI),
    }
  }

  const previous = crossings[index - 1]
  const start = previous?.end ?? 0
  const y = previous ? previous.gap - start : originY
  const end = next?.start ?? length
  const t = (position - start) / Math.max(1, end - start)
  const target = next ? next.gap - next.start : bottom
  const launch = start ? 1 : 1 - (1 - t) ** 5
  const curve = Math.sin(2 * Math.PI * t) * sway
  const x = direction > 0 ? edge - curve : edge + span + curve
  return {
    x: (x - originX) * launch,
    y: y + (target - y) * ease(t) - originY,
    scale: 1 - (1 - scale) * launch,
  }
}
