const CELLS = [
  [2, 0],
  [3, 0],
  [5, 0],
  [6, 0],
  [1, 1],
  [2, 1],
  [3, 1],
  [4, 1],
  [5, 1],
  [6, 1],
  [0, 2],
  [1, 2],
  [2, 2, true],
  [3, 2],
  [4, 2],
  [5, 2, true],
  [6, 2],
  [7, 2],
  [1, 3],
  [2, 3],
  [3, 3],
  [4, 3],
  [5, 3],
  [6, 3],
]

const CLOUDS = [
  { top: '18%', left: '8%', size: 16, fromX: '-4vw', toX: '6vw', fromY: '0vh', toY: '6vh' },
  { top: '70%', left: '78%', size: 18, fromX: '4vw', toX: '-6vw', fromY: '0vh', toY: '-6vh' },
  { top: '80%', left: '6%', size: 13, fromX: '-2vw', toX: '8vw', fromY: '2vh', toY: '-4vh' },
]

function Mark({ size }) {
  return (
    <span className="cloud float-cloud" style={{ '--s': `${size}px` }} aria-hidden="true">
      {CELLS.map(([c, r, eye]) => (
        <span key={`${c}-${r}`} className="tile" style={{ '--c': c, '--r': r }}>
          {eye ? <span className="eye" /> : null}
        </span>
      ))}
    </span>
  )
}

export default function ScrollClouds() {
  return (
    <div className="scroll-clouds" aria-hidden="true">
      {CLOUDS.map((cloud) => (
        <span
          key={`${cloud.top}-${cloud.left}`}
          className="drift"
          style={{
            top: cloud.top,
            left: cloud.left,
            '--from-x': cloud.fromX,
            '--to-x': cloud.toX,
            '--from-y': cloud.fromY,
            '--to-y': cloud.toY,
          }}
        >
          <Mark size={cloud.size} />
        </span>
      ))}
    </div>
  )
}
