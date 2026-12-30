export function Arrow({ direction = 'up-right' }: { direction?: 'up-right' | 'down' | 'up' | 'right' }) {
  return (
    <svg className={`arrow ${direction}`} aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d="M3.5 12h17m-7.5-7.5 7.5 7.5-7.5 7.5" />
    </svg>
  )
}

export function Mail() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
      <rect x="2" y="4.5" width="20" height="15" rx="2.1" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  )
}

export function LinkedIn() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path fillRule="evenodd" d="M3 1.4h18c.9 0 1.6.7 1.6 1.6v18c0 .9-.7 1.6-1.6 1.6H3c-.9 0-1.6-.7-1.6-1.6V3c0-.9.7-1.6 1.6-1.6Zm4.7 18.1V9.4H4.5v10.1h3.2ZM6.1 8a1.84 1.84 0 1 0 0-3.68A1.84 1.84 0 0 0 6.1 8Zm13.4 11.5v-5.56c0-2.72-.6-4.8-3.76-4.8-1.52 0-2.55.84-2.97 1.64h-.04V9.4h-3v10.1h3.14v-5c0-1.32.25-2.6 1.9-2.6 1.63 0 1.65 1.5 1.65 2.68v4.92h3.08Z" />
    </svg>
  )
}

export function Globe() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" fill="none" strokeWidth="1.45">
      <g transform="rotate(-22 12 12)">
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4.4" ry="10" />
        <path d="M2 12h20M4 6.5q8 3.5 16 0M4 17.5q8-3.5 16 0" />
      </g>
    </svg>
  )
}

export function Spark({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size / 40})`}
      d="M0-22C1.8-5 4-2 18 0 4 1.8 1.8 4 0 22-1.8 4-4 1.8-18 0-4-2-1.8-5 0-22Z"
      fill="currentColor"
    />
  )
}
