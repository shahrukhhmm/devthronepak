import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import './styles/index.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Metrics from './components/Metrics'
import Services from './components/Services'
import Products from './components/Products'
import Projects from './components/Projects'
import Fleet from './components/Fleet'
import About from './components/About'
import Process from './components/Process'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import PrivacyPolicy from './components/PrivacyPolicy'
import Footer from './components/Footer'

const isPrivacyRoute = (path) => {
  const clean = path.replace(/\/+$/, '').toLowerCase()
  return clean === '/privacy-policy' || clean === '/privacy-policy/chidiya-udd'
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (to) => {
    setMobileMenuOpen(false)
    if (to.startsWith('/#')) {
      const hash = to.slice(1)
      window.history.pushState({}, '', '/')
      setCurrentPath('/')
      requestAnimationFrame(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      })
      return
    }
    window.history.pushState({}, '', to)
    setCurrentPath(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(''), 3000)
  }

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text)
    showToast(`Copied ${label} to clipboard`)
  }

  const showingPrivacy = isPrivacyRoute(currentPath)

  return (
    <div className="portfolio-app company-app">
      <div className="ambient-glow" />

      {toastMessage && (
        <div className="toast-alert" role="status">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        showingPrivacy={showingPrivacy}
        onNavigate={navigate}
      />
      <main>
        {showingPrivacy ? (
          <PrivacyPolicy onBackHome={navigate} />
        ) : (
          <>
            <Hero copyToClipboard={copyToClipboard} />
            <Metrics />
            <Services />
            <Products onNavigate={navigate} />
            <Projects />
            <Fleet />
            <About />
            <Process />
            <Experience />
            <Skills />
            <Contact copyToClipboard={copyToClipboard} showToast={showToast} />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} showingPrivacy={showingPrivacy} />
    </div>
  )
}
