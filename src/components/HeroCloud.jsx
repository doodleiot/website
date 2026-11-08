import { useEffect, useRef } from 'react'
import { CLOUD_ORDER } from '../data/cloud.js'

export default function HeroCloud() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (event) => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const box = el.getBoundingClientRect()
        const dx = (event.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2)
        const dy = (event.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2)
        el.style.setProperty('--look-x', Math.max(-1, Math.min(1, dx)).toFixed(3))
        el.style.setProperty('--look-y', Math.max(-1, Math.min(1, dy)).toFixed(3))
      })
    }

    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="hero-cloud" ref={ref} aria-hidden="true">
      <span className="hero-cloud-beam" />
      <div className="hero-cloud-body">
        {CLOUD_ORDER.map(([c, r, eye], index) => (
          <span key={`${c}-${r}`} className="vox" style={{ '--c': c, '--r': r, '--i': index }}>
            {eye ? <span className="vox-eye" /> : null}
          </span>
        ))}
      </div>
    </div>
  )
}
