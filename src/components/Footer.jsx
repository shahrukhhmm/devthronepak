import { ChevronDown, Mail, MapPin, Phone, ArrowUpRight, MessageCircle } from 'lucide-react'
import { 
  companyName, 
  email, 
  phone, 
  phoneRaw, 
  whatsappUrl, 
  address, 
  logoPath, 
  companyProfilePdf 
} from '../data/site'

export default function Footer({ onNavigate, showingPrivacy }) {
  const handleAnchor = (e, hash) => {
    if (showingPrivacy && onNavigate) {
      e.preventDefault()
      onNavigate(`/${hash}`)
    }
  }

  const handlePolicy = (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate('/privacy-policy/chidiya-udd')
    }
  }

  return (
    <footer className="site-footer">
      <div className="container footer-top-grid">
        <div className="footer-brand-col">
          <div className="footer-logo-wrap">
            <img 
              src={logoPath} 
              alt="DevThrone Logo" 
              className="footer-logo-img" 
              width="36" 
              height="36" 
            />
            <span className="footer-brand-title">
              DEV<span style={{ color: 'var(--accent)' }}>THRONE</span>
            </span>
          </div>
          <p className="footer-brand-desc">
            Next-generation digital powerhouse specializing in Custom Web &amp; SaaS, Mobile Apps, Technical SEO, Performance Marketing, AI Integrations, and 200+ Multi-Domain Cloud Fleet DevOps.
          </p>
          <div className="footer-contact-items">
            <div className="footer-contact-line">
              <Mail size={14} style={{ color: 'var(--accent)' }} />
              <a href={`mailto:${email}`}>{email}</a>
            </div>
            <div className="footer-contact-line">
              <Phone size={14} style={{ color: 'var(--accent)' }} />
              <a href={`tel:${phoneRaw}`}>{phone}</a>
            </div>
            <div className="footer-contact-line">
              <MapPin size={14} style={{ color: 'var(--accent)' }} />
              <span>{address}</span>
            </div>
          </div>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Core Services</h4>
          <ul>
            <li><a href="#services">Custom Web &amp; SaaS</a></li>
            <li><a href="#services">Mobile App Development</a></li>
            <li><a href="#services">Technical SEO Optimization</a></li>
            <li><a href="#services">Digital &amp; Growth Marketing</a></li>
            <li><a href="#services">AI &amp; RAG Integrations</a></li>
            <li><a href="#services">Cloud DevOps &amp; Fleet Operations</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Products &amp; Company</h4>
          <ul>
            <li><a href="#products" onClick={(e) => handleAnchor(e, '#products')}>Our Products — Chidiya Udd</a></li>
            <li><a href="/privacy-policy/chidiya-udd" onClick={handlePolicy}>Privacy Policy (Google Play)</a></li>
            <li><a href="#about" onClick={(e) => handleAnchor(e, '#about')}>About DevThrone</a></li>
            <li><a href="#projects" onClick={(e) => handleAnchor(e, '#projects')}>Client Portfolio &amp; Case Studies</a></li>
            <li><a href="#fleet" onClick={(e) => handleAnchor(e, '#fleet')}>200+ Fleet Showcase</a></li>
            <li><a href={companyProfilePdf} target="_blank" rel="noreferrer">Download Company Profile</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">Quick Action</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            Ready to scale your next digital venture? Connect with DevThrone today.
          </p>
          <a href="#contact" className="btn-primary" style={{ padding: '10px 18px', fontSize: '12px', width: '100%', justifyContent: 'center' }}>
            <span>Start a Project</span>
            <ArrowUpRight size={14} />
          </a>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noreferrer" 
            className="btn-whatsapp" 
            style={{ marginTop: '8px', padding: '9px 18px', fontSize: '12px', width: '100%', justifyContent: 'center' }}
          >
            <MessageCircle size={14} />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>

      <div className="container footer-bottom-inner">
        <div className="footer-copy">
          © {new Date().getFullYear()} DEVTHRONE TECHNOLOGIES · ALL RIGHTS RESERVED.
        </div>

        <div className="footer-legal-links">
          <a href="/privacy-policy/chidiya-udd" onClick={handlePolicy} style={{ color: 'var(--accent)' }}>Privacy Policy</a>
          <span> · Web · App · SEO · Marketing · AI · DevOps</span>
        </div>

        <button
          id="footer-back-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn-back-to-top"
          aria-label="Scroll back to top of page"
        >
          <span>Back to Top</span>
          <ChevronDown size={14} style={{ transform: 'rotate(180deg)' }} />
        </button>
      </div>
    </footer>
  )
}
