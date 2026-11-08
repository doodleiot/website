import { useLocation } from 'react-router-dom'

const HOME = [
  { v: 0, x: '4%', y: '22%', s: 0.9, say: 'sketch', side: 'right' },
  { v: 2, x: '11%', y: '68%', s: 0.78, say: 'ping', side: 'right' },
  { v: 1, x: '80%', y: '18%', s: 0.8, flip: true },
  { v: 3, x: '88%', y: '64%', s: 0.92, flip: true, say: 'ready', side: 'left' },
  { v: 0, x: '47%', y: '84%', s: 0.46 },
  { v: 2, x: '30%', y: '15%', s: 0.42, flip: true },
  { v: 1, x: '64%', y: '14%', s: 0.38 },
  { v: 3, x: '94%', y: '40%', s: 0.46, flip: true },
]

const QUIET = [
  { v: 1, x: '6%', y: '20%', s: 0.52 },
  { v: 2, x: '22%', y: '16%', s: 0.4, flip: true },
  { v: 0, x: '88%', y: '18%', s: 0.46, flip: true },
  { v: 3, x: '90%', y: '38%', s: 0.4 },
]

function Head({ cx, cy }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="12" fill="#fffdf8" stroke="#1a1a1a" strokeWidth="2.3" />
      <circle cx={cx - 4.2} cy={cy - 1.5} r="1.35" fill="#1a1a1a" />
      <circle cx={cx + 4.2} cy={cy - 1.5} r="1.35" fill="#1a1a1a" />
      <path
        d={`M${cx - 4.5} ${cy + 4.2}c1.6 2.2 7.2 2.2 9 0`}
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  )
}

function Figure({ variant, flip }) {
  const ink = {
    fill: 'none',
    stroke: '#1a1a1a',
    strokeWidth: 2.3,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  return (
    <svg viewBox="0 0 80 118" className={flip ? 'flip' : undefined} aria-hidden="true">
      <ellipse cx="40" cy="110" rx="15" ry="3.2" fill="rgba(30,24,16,0.13)" />
      {variant === 0 && (
        <>
          <Head cx={40} cy={20} />
          <path d="M40 32v36" {...ink} />
          <path d="M40 44L20 58" {...ink} />
          <path d="M40 44L60 56" {...ink} />
          <path d="M40 68L26 106" {...ink} />
          <path d="M40 68L56 106" {...ink} />
        </>
      )}
      {variant === 1 && (
        <>
          <Head cx={40} cy={22} />
          <path d="M40 34v34" {...ink} />
          <path d="M40 46L18 60" {...ink} />
          <path d="M40 42L58 20" {...ink} />
          <path d="M40 68L30 106" {...ink} />
          <path d="M40 68L54 106" {...ink} />
        </>
      )}
      {variant === 2 && (
        <>
          <Head cx={34} cy={20} />
          <path d="M36 32L40 68" {...ink} />
          <path d="M38 46L16 58" {...ink} />
          <path d="M40 46L62 40" {...ink} />
          <path d="M40 68L16 104" {...ink} />
          <path d="M40 68L64 100" {...ink} />
        </>
      )}
      {variant === 3 && (
        <>
          <Head cx={40} cy={20} />
          <path d="M40 32v36" {...ink} />
          <path d="M40 48L22 64" {...ink} />
          <path d="M40 48L58 64" {...ink} />
          <path d="M40 68L32 106" {...ink} />
          <path d="M40 68L50 106" {...ink} />
        </>
      )}
    </svg>
  )
}

export default function Doodles() {
  const { pathname } = useLocation()
  const figures = pathname.startsWith('/team') ? QUIET : HOME

  return (
    <div className="doodles" aria-hidden="true">
      {figures.map((figure) => (
        <span
          key={`${figure.x}-${figure.y}`}
          className="figure"
          style={{
            left: figure.x,
            top: figure.y,
            transform: `scale(${figure.s})`,
          }}
        >
          <Figure variant={figure.v} flip={figure.flip} />
          {figure.say ? <span className={`bubble ${figure.side}`}>{figure.say}</span> : null}
        </span>
      ))}
    </div>
  )
}
