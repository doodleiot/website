import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { team } from '../data/team.js'
import { Arrow } from '../components/Icons.jsx'

export default function Team() {
  useEffect(() => {
    document.title = 'Team — Doodle IOT'
  }, [])

  return (
    <main className="stage">
      <div className="sheet">
        <p className="eyebrow">
          <span className="dot" />
          Team
        </p>
        <div className="cards">
          {team.map((person) => (
            <Link key={person.slug} to={`/team/${person.slug}`} className="card">
              <span>{person.name}</span>
              <span className="round">
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
