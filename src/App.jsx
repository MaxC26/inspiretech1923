import { Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ContactoPage from './pages/ContactoPage'
import { routes } from './utils/rutas'
import { useEffect } from 'react'
import AOS from 'aos'
import './App.css'
import './assets/css/fonts.css'
import './assets/css/styles.css'

let aosInitialized = false

function App() {
  const location = useLocation()

  useEffect(() => {
    if (!aosInitialized) {
      AOS.init()
      aosInitialized = true
    }

    const handleLoad = () => {
      AOS.refreshHard()
    }

    window.addEventListener('load', handleLoad)
    return () => {
      window.removeEventListener('load', handleLoad)
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)

    const frameId = window.requestAnimationFrame(() => {
      AOS.refreshHard()
    })

    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [location.pathname])

  return (
    <>
      <Routes>
        <Route path={routes.frontend.home} element={<HomePage />} />
        <Route path={routes.frontend.contacto} element={<ContactoPage />} />
      </Routes>
    </>
  )
}

export default App
