import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ScrollClouds from '../components/ScrollClouds.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import Team from './Team.jsx'

const SECTIONS = ['home', 'about', 'team']

const TITLES = {
  home: 'Doodle IOT',
  about: 'About — Doodle IOT',
  team: 'Team — Doodle IOT',
}

function sectionFromPath(pathname) {
  if (pathname === '/about') return 'about'
  if (pathname === '/team') return 'team'
  return 'home'
}

function pathFromSection(section) {
  if (section === 'home') return '/'
  return `/${section}`
}

export default function Story() {
  const indexRef = useRef(SECTIONS.indexOf(sectionFromPath(window.location.pathname)))
  const movingRef = useRef(false)
  const ignorePath = useRef(false)
  const goToRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [index, setIndex] = useState(indexRef.current)
  const [smooth, setSmooth] = useState(false)

  const goTo = (nextIndex) => {
    const next = Math.max(0, Math.min(SECTIONS.length - 1, nextIndex))
    if (next === indexRef.current || movingRef.current) return
    indexRef.current = next
    movingRef.current = true
    setIndex(next)
    document.title = TITLES[SECTIONS[next]]
    document.documentElement.style.setProperty('--scroll', String(next / (SECTIONS.length - 1)))
    const path = pathFromSection(SECTIONS[next])
    if (window.location.pathname !== path) {
      ignorePath.current = true
      navigate(path, { replace: true })
    }
    window.setTimeout(() => {
      movingRef.current = false
    }, 900)
  }

  goToRef.current = goTo

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setSmooth(!reduce)
    document.title = TITLES[SECTIONS[indexRef.current]]
    document.documentElement.style.setProperty('--scroll', String(indexRef.current / (SECTIONS.length - 1)))
  }, [])

  useEffect(() => {
    const next = SECTIONS.indexOf(sectionFromPath(pathname))
    if (ignorePath.current) {
      ignorePath.current = false
      return
    }
    if (next === indexRef.current) return
    movingRef.current = false
    goToRef.current(next)
  }, [pathname])

  useEffect(() => {
    const onWheel = (event) => {
      event.preventDefault()
      if (movingRef.current) return
      if (Math.abs(event.deltaY) < 12) return
      goToRef.current(indexRef.current + (event.deltaY > 0 ? 1 : -1))
    }

    let touchStart = 0
    const onTouchStart = (event) => {
      touchStart = event.touches[0].clientY
    }
    const onTouchMove = (event) => {
      event.preventDefault()
    }
    const onTouchEnd = (event) => {
      if (movingRef.current) return
      const delta = touchStart - event.changedTouches[0].clientY
      if (Math.abs(delta) < 40) return
      goToRef.current(indexRef.current + (delta > 0 ? 1 : -1))
    }

    const onKey = (event) => {
      if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '].includes(event.key)) return
      event.preventDefault()
      if (movingRef.current) return
      const down = event.key === 'ArrowDown' || event.key === 'PageDown' || (event.key === ' ' && !event.shiftKey)
      goToRef.current(indexRef.current + (down ? 1 : -1))
    }

    const story = document.querySelector('.story')
    story?.addEventListener('wheel', onWheel, { passive: false })
    story?.addEventListener('touchstart', onTouchStart, { passive: true })
    story?.addEventListener('touchmove', onTouchMove, { passive: false })
    story?.addEventListener('touchend', onTouchEnd)
    window.addEventListener('keydown', onKey)
    return () => {
      story?.removeEventListener('wheel', onWheel)
      story?.removeEventListener('touchstart', onTouchStart)
      story?.removeEventListener('touchmove', onTouchMove)
      story?.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <main className="story">
      <ScrollClouds />
      <div
        className={smooth ? 'track is-smooth' : 'track'}
        style={{ transform: `translate3d(0, calc(${index} * -100vh), 0)` }}
      >
        <Home />
        <About />
        <Team />
      </div>
    </main>
  )
}
