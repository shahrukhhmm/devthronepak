import { ArrowUpRight, Menu, MessageCircle, Moon, Sun, X, PhoneCall } from 'lucide-react'
import { phoneRaw, whatsappUrl, companyName, logoPath } from '../data/site'

export default function Header({ theme, toggleTheme, mobileMenuOpen, setMobileMenuOpen, showingPrivacy, onNavigate }) {
  const handleAnchor = (e, hash) => {
    setMobileMenuOpen(false)
    if (showingPrivacy && onNavigate) {
      e.preventDefault()
      onNavigate(`/${hash}`)
    }
  }

  const handleHome = (e) => {
    setMobileMenuOpen(false)
    if (showingPrivacy && onNavigate) {
      e.preventDefault()
      onNavigate('/')
    }
  }

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <div className="brand-wrapper">
          <a href="#home" onClick={handleHome} className="brand-link" aria-label="DevThrone Home">
            <img 
              src={logoPath} 
              alt="DevThrone Logo" 
              className="brand-logo-img" 
              width="42" 
              height="42" 
            />
            <div className="brand-text-block">
              <span className="brand-name">
                DEV<span className="brand-gold">THRONE</span>
              </span>
              <span className="brand-subline">WEB · APP · SEO · AI · MARKETING</span>
            </div>
          </a>
        </div>

        <nav className="nav-links" aria-label="Main Navigation">
          <a href="#services" onClick={(e) => handleAnchor(e, '#services')}>Services</a>
          <a href="#products" onClick={(e) => handleAnchor(e, '#products')}>Our Products</a>
          <a href="#projects" onClick={(e) => handleAnchor(e, '#projects')}>Work &amp; Portfolio</a>
          <a href="#fleet" onClick={(e) => handleAnchor(e, '#fleet')}>200+ Fleet</a>
          <a href="#about" onClick={(e) => handleAnchor(e, '#about')}>About</a>
          <a href="#contact" onClick={(e) => handleAnchor(e, '#contact')}>Contact</a>
        </nav>

        <div className="header-actions">
          <button
            id="header-theme-toggle-btn"
            onClick={toggleTheme}
            className="theme-toggle-btn"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            id="header-phone-cta-btn"
            href={`tel:${phoneRaw}`}
            className="btn-header-phone"
            title="Call DevThrone Directly"
          >
            <PhoneCall size={14} />
            <span>Call Us</span>
          </a>

          <a id="header-contact-cta-btn" href="#contact" className="btn-header-cta">
            <span>Get a Quote</span>
            <ArrowUpRight size={15} />
          </a>

          <button
            id="header-mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="menu-toggle-btn"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-links">
          <a href="#home" onClick={handleHome}>Home</a>
          <a href="#services" onClick={(e) => handleAnchor(e, '#services')}>Services</a>
          <a href="#products" onClick={(e) => handleAnchor(e, '#products')}>Our Products (Chidiya Udd)</a>
          <a href="#projects" onClick={(e) => handleAnchor(e, '#projects')}>Portfolio &amp; Work</a>
          <a href="#fleet" onClick={(e) => handleAnchor(e, '#fleet')}>200+ Multi-Domain Fleet</a>
          <a href="#about" onClick={(e) => handleAnchor(e, '#about')}>About DevThrone</a>
          <a href="/privacy-policy/chidiya-udd" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('/privacy-policy/chidiya-udd') } }}>Privacy Policy</a>
          <a href="#contact" onClick={(e) => handleAnchor(e, '#contact')}>Contact Us</a>
        </div>

        <div className="mobile-actions">
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-primary"
            style={{ justifyContent: 'center' }}
          >
            <span>Start a Project</span>
            <ArrowUpRight size={16} />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp"
            style={{ justifyContent: 'center' }}
          >
            <MessageCircle size={16} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  )
}
