import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Loader from './components/Loader.jsx'
import Story from './pages/Story.jsx'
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
          <Route element={<Story />}>
            <Route index element={null} />
            <Route path="about" element={null} />
            <Route path="team" element={null} />
          </Route>
          <Route path="team/:slug" element={<Person />} />
        </Route>
      </Routes>
    </>
  )
}
