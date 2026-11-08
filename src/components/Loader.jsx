// Column, row, and whether the cube carries an eye.
// The shape follows the company cloud: two humps, a wider face, side nubs.
const CLOUD = [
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

const ORDER = [...CLOUD].sort((a, b) => a[1] - b[1] || a[0] - b[0])

export default function Loader({ leaving }) {
  return (
    <div className={`loader${leaving ? ' leave' : ''}`} role="status" aria-live="polite">
      <span className="sr">Loading Doodle IOT</span>
      <div className="splash" aria-hidden="true">
        <div className="cloud">
          {ORDER.map(([c, r, eye], index) => (
            <span
              key={`${c}-${r}`}
              className="block"
              style={{
                '--c': c,
                '--r': r,
                animationDelay: `${index * 62}ms`,
              }}
            >
              {eye ? <span className="eye" /> : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
