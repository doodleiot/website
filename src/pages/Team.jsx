import { Link } from 'react-router-dom'
import { team } from '../data/team.js'

export default function Team() {
  return (
    <section id="team" className="panel">
      <div className="sheet">
        <p className="kicker">Team</p>
        <div className="cards">
          {team.map((person, index) => (
            <Link
              key={person.slug}
              to={`/team/${person.slug}`}
              className={`card tilt-${index}`}
            >
              {person.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
