import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Loader from './components/Loader.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Team from './pages/Team.jsx'
import Person from './pages/Person.jsx'

export default function App() {
  const [boot, setBoot] = useState('play')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setBoot('done')
      return
    }
    const leave = setTimeout(() => setBoot('leave'), 2300)
    const done = setTimeout(() => setBoot('done'), 2900)
    return () => {
      clearTimeout(leave)
      clearTimeout(done)
    }
  }, [])

  return (
    <>
      {boot !== 'done' && <Loader leaving={boot === 'leave'} />}
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="team" element={<Team />} />
          <Route path="team/:slug" element={<Person />} />
        </Route>
      </Routes>
    </>
  )
}
