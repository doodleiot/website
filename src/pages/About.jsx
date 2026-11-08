import { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    document.title = 'About — Doodle IOT'
  }, [])

  return (
    <main className="stage">
      <h1 className="display about">
        <span>We build custom</span>
        <span>
          <em>websites & apps</em> for
        </span>
        <span>ambitious clients.</span>
      </h1>
    </main>
  )
}
