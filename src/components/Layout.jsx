import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Arrow } from './Icons.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="scene">
      <header className="nav">
        <div className="nav-inner">
          <Link to="/" className="brand" aria-label="Doodle IOT, home">
            <img src="/logo-cloud.png" alt="" className="brand-cloud" />
            <img src="/logo-word.png" alt="Doodle IOT" className="brand-word" />
          </Link>
          <nav className="links" aria-label="Pages">
            <NavLink to="/" end className={() => (pathname === '/' && !hash ? 'active' : undefined)}>
              Home
            </NavLink>
            <Link to={{ pathname: '/', hash: '#services' }} className={pathname === '/' && hash === '#services' ? 'active' : undefined}>
              Services
            </Link>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/team">Team</NavLink>
          </nav>
          <Link to="/team" className="btn btn-dark nav-cta">
            Get Started <Arrow />
          </Link>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
