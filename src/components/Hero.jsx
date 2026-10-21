import { 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Copy, 
  Cpu, 
  FileText, 
  Globe2, 
  Layers3, 
  Mail, 
  MessageCircle, 
  PhoneCall, 
  Rocket, 
  Search, 
  Smartphone, 
  Sparkles, 
  TrendingUp 
} from 'lucide-react'
import { 
  email, 
  phone, 
  phoneRaw, 
  whatsappUrl, 
  logoPath, 
  companyName, 
  companyProfilePdf 
} from '../data/site'

export default function Hero({ copyToClipboard }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content-col">
          <div className="availability-pill">
            <span className="pulse-dot" />
            <span>DevThrone — Enterprise Digital &amp; Software Solutions</span>
          </div>

          <div className="hero-role-badge">
            <span className="badge-highlight">WEB</span>
            <span className="sep">·</span>
            <span className="badge-highlight">APP</span>
            <span className="sep">·</span>
            <span className="badge-highlight">SEO</span>
            <span className="sep">·</span>
            <span className="badge-highlight">MARKETING</span>
            <span className="sep">·</span>
            <span className="badge-highlight">AI</span>
            <span className="sep">·</span>
            <span className="badge-highlight">DEVOPS</span>
          </div>

          <h1 className="hero-title">
            Transforming Ideas Into <br />
            <span className="hero-highlight">High-Performance</span> Digital Empires.
          </h1>

          <p className="hero-bio">
            Welcome to <strong>DEVTHRONE</strong>. We are a premier full-service technology powerhouse engineering next-generation <strong>Web Platforms</strong>, high-performance <strong>Mobile Apps</strong>, rank-dominating <strong>Technical SEO</strong>, high-ROI <strong>Digital Marketing</strong>, and cutting-edge <strong>AI &amp; RAG Systems</strong>. Managing enterprise fleets of <strong>200+ live domains</strong> with 99.9% uptime.
          </p>

          <div className="hero-buttons">
            <a id="hero-get-quote-btn" href="#contact" className="btn-primary">
              <span>Request a Quote / Consultation</span>
              <ArrowRight size={16} />
            </a>

            <a
              id="hero-whatsapp-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
              title="Chat directly with DevThrone team"
            >
              <MessageCircle size={16} />
              <span>Instant WhatsApp</span>
            </a>

            <a
              id="hero-call-btn"
              href={`tel:${phoneRaw}`}
              className="btn-secondary"
              title="Call DevThrone direct line"
            >
              <PhoneCall size={16} />
              <span>{phone}</span>
            </a>
          </div>

          {/* Core Services Pills Preview */}
          <div className="hero-services-strip">
            <span className="services-strip-label">OUR DOMAINS OF EXCELLENCE:</span>
            <div className="hero-service-tags">
              <a href="#services" className="hero-tag-link">
                <Globe2 size={13} />
                <span>Web &amp; SaaS</span>
              </a>
              <a href="#services" className="hero-tag-link">
                <Smartphone size={13} />
                <span>Mobile Apps (iOS/Android)</span>
              </a>
              <a href="#services" className="hero-tag-link">
                <Search size={13} />
                <span>Technical SEO</span>
              </a>
              <a href="#services" className="hero-tag-link">
                <TrendingUp size={13} />
                <span>Growth Marketing</span>
              </a>
              <a href="#services" className="hero-tag-link">
                <Cpu size={13} />
                <span>AI &amp; RAG</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hero Visual Column with DT Logo Showcase */}
        <div className="hero-visual-wrap">
          <div className="devthrone-brand-card">
            <div className="dt-logo-emblem-wrap">
              <div className="dt-logo-glow" />
              <img
                src={logoPath}
                alt="DevThrone Logo"
                className="dt-hero-logo"
                loading="eager"
                fetchPriority="high"
                width="280"
                height="280"
              />
            </div>

            <div className="dt-card-badge">
              <Sparkles size={16} className="dt-sparkle" />
              <span>OFFICIAL ENTERPRISE AGENCY</span>
            </div>

            <div className="dt-card-features">
              <div className="dt-feature-item">
                <CheckCircle2 size={16} className="dt-check-icon" />
                <span>Full-Cycle Custom Software &amp; Mobile</span>
              </div>
              <div className="dt-feature-item">
                <CheckCircle2 size={16} className="dt-check-icon" />
                <span>AI-Driven Automation &amp; Intelligence</span>
              </div>
              <div className="dt-feature-item">
                <CheckCircle2 size={16} className="dt-check-icon" />
                <span>200+ Multi-Domain Cloud Fleet In Production</span>
              </div>
            </div>

            <div className="dt-card-footer">
              <div className="dt-contact-pill">
                <Mail size={13} />
                <span>{email}</span>
                <button 
                  onClick={() => copyToClipboard(email, 'Email')}
                  className="dt-copy-inline"
                  title="Copy Email"
                  aria-label="Copy Email"
                >
                  <Copy size={12} />
                </button>
              </div>
            </div>
          </div>

          {/* Floating Achievement Badges */}
          <div className="floating-chip chip-fleet">
            <div className="chip-icon">
              <Globe2 size={20} />
            </div>
            <div className="chip-text">
              <strong>200+ Websites</strong>
              <small>Enterprise Fleet Managed</small>
            </div>
          </div>

          <div className="floating-chip chip-stack">
            <div className="chip-icon" style={{ background: 'rgba(255, 196, 37, 0.15)', color: 'var(--accent)' }}>
              <Rocket size={20} />
            </div>
            <div className="chip-text">
              <strong>Web · App · SEO · AI</strong>
              <small>End-to-End Delivery</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
