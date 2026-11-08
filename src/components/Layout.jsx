import { NavLink, Outlet } from 'react-router-dom'
import Doodles from './Doodles.jsx'

export default function Layout() {
  return (
    <div className="scene">
      <header className="nav">
        <NavLink to="/" end className="brand" aria-label="Doodle IOT, home">
          <img src="/logo.png" alt="Doodle IOT" />
        </NavLink>
        <nav className="links" aria-label="Pages">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/team">Team</NavLink>
        </nav>
      </header>
      <Doodles />
      <Outlet />
    </div>
  )
}
