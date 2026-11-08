import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { team } from '../data/team.js'

export default function Person() {
  const { slug } = useParams()
  const person = team.find((member) => member.slug === slug)

  useEffect(() => {
    document.title = person ? `${person.name} — Doodle IOT` : 'Team — Doodle IOT'
  }, [person])

  if (!person) {
    return (
      <main className="stage">
        <div className="sheet copy">
          <Link to="/team" className="back">
            ← Team
          </Link>
          <h1 className="display person">
            <span>Nobody by that name.</span>
          </h1>
        </div>
      </main>
    )
  }

  return (
    <main className="stage">
      <article className="sheet copy">
        <Link to="/team" className="back">
          ← Team
        </Link>
        <h1 className="display person">
          <span style={{ '--tilt': '-0.6deg' }}>{person.name}</span>
        </h1>
        {person.bio.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </article>
    </main>
  )
}
