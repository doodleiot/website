import { CLOUD_ORDER } from '../data/cloud.js'

export default function Loader({ leaving }) {
  return (
    <div className={`loader${leaving ? ' leave' : ''}`} role="status" aria-live="polite">
      <span className="sr">Loading Doodle IOT</span>
      <div className="splash" aria-hidden="true">
        <div className="cloud">
          {CLOUD_ORDER.map(([c, r, eye], index) => (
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
