import { useEffect, useState } from 'react'
import {
  Gamepad2,
  ShieldCheck,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Globe,
  WifiOff,
  Smartphone,
  FileText,
  Users,
  Trophy,
  Clock,
  Star,
  Smile,
  Images,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { chidiyaUddProduct } from '../data/products'
import { email, phone, phoneRaw } from '../data/site'

const TABS = [
  { id: 'overview', label: 'Overview & Features', icon: Sparkles },
  { id: 'howtoplay', label: 'How to Play', icon: BookOpen },
  { id: 'playstore', label: 'Google Play & Safety', icon: ShieldCheck }
]

export default function Products({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const product = chidiyaUddProduct
  const screenshots = product.screenshots || []

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % screenshots.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, screenshots.length])

  const handleOpenPolicy = (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(product.privacyPolicyUrl)
    }
  }

  return (
    <section id="products" className="section-pad products-section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Gamepad2 size={14} />
            <span>OUR PRODUCTS &amp; MOBILE GAMES</span>
          </div>
          <h2 className="section-title">
            In-House Products &amp; <br />
            <span style={{ color: 'var(--accent)' }}>Play Store Releases.</span>
          </h2>
          <p className="section-subtitle">
            Alongside client engineering, DevThrone designs and publishes original consumer products. Explore our featured Android game, complete how-to-play guide, and Google Play Console compliance details.
          </p>
        </div>

        {/* Featured Product Hero Card */}
        <div className="product-showcase-card">
          <div className="product-showcase-media">
            <img
              src={product.image}
              alt={`${product.name} — Official Game Logo`}
              className="product-showcase-img"
              loading="lazy"
            />
            <div className="product-media-badge">
              <WifiOff size={13} />
              <span>100% Offline</span>
            </div>
          </div>

          <div className="product-showcase-info">
            <div className="product-meta-top">
              <span className="product-category-pill">{product.category}</span>
              <span className="product-version-pill">v{product.version} · {product.platform}</span>
            </div>

            <h3 className="product-title">{product.name}</h3>
            <p className="product-tagline">{product.tagline}</p>

            <div className="product-badges-row">
              {product.badges.map((badge) => (
                <span key={badge} className="product-feature-chip">
                  <CheckCircle2 size={12} />
                  <span>{badge}</span>
                </span>
              ))}
            </div>

            <div className="product-quick-stats">
              {product.quickStats.map((stat) => (
                <div key={stat.label} className="product-stat-box">
                  <span className="product-stat-value">{stat.value}</span>
                  <span className="product-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="product-cta-row">
              <a
                href={product.privacyPolicyUrl}
                onClick={handleOpenPolicy}
                className="btn-primary"
                id="product-privacy-policy-btn"
              >
                <FileText size={15} />
                <span>Privacy Policy</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveTab('howtoplay')}
                className="btn-secondary"
                id="product-howtoplay-btn"
              >
                <BookOpen size={15} />
                <span>How to Play</span>
              </button>
              <a href="#contact" className="btn-secondary" id="product-support-btn">
                <span>Developer Support</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Game Screenshots Gallery */}
        {screenshots.length > 0 && (
          <div className="product-screenshots-section">
            <div className="product-screenshots-header">
              <div className="product-screenshots-title-wrap">
                <Images size={18} />
                <h4>Game Screenshots</h4>
                <span className="product-screenshots-count">{screenshots.length} screens</span>
              </div>
              <p>Click any screenshot to inspect full-screen gameplay, modes, characters, and settings.</p>
            </div>

            <div className="product-screenshots-grid">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  className="screenshot-phone-card"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open screenshot: ${shot.title}`}
                >
                  <div className="screenshot-phone-frame">
                    <img
                      src={encodeURI(shot.src)}
                      alt={`${product.name} — ${shot.title}`}
                      loading="lazy"
                    />
                  </div>
                  <div className="screenshot-phone-meta">
                    <h5>{shot.title}</h5>
                    <p>{shot.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Tabs */}
        <div className="product-tabs-bar" role="tablist" aria-label="Chidiya Udd Product Details">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`product-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`product-tab-btn ${activeTab === id ? 'active' : ''}`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="product-tab-panel" role="tabpanel">
          {activeTab === 'overview' && (
            <div className="product-overview-content">
              <div className="product-description-box">
                <h4 className="product-sub-heading">About {product.name}</h4>
                {product.fullDescription.map((para, idx) => (
                  <p key={idx} className="product-body-text">{para}</p>
                ))}
                <div className="product-store-meta">
                  <div>
                    <Smartphone size={14} />
                    <span><strong>Platform:</strong> {product.platform} (Flutter)</span>
                  </div>
                  <div>
                    <Globe size={14} />
                    <span><strong>Languages:</strong> English, Roman Urdu, Urdu</span>
                  </div>
                  <div>
                    <Users size={14} />
                    <span><strong>Modes:</strong> Solo &amp; 2-Player Local Pass-and-Play</span>
                  </div>
                  <div>
                    <Trophy size={14} />
                    <span><strong>Price:</strong> {product.price} · No In-App Purchases</span>
                  </div>
                </div>
              </div>

              <div className="product-features-grid">
                {product.highlights.map((item) => (
                  <div key={item.title} className="product-detail-card">
                    <div className="product-detail-icon">
                      <Star size={16} />
                    </div>
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'howtoplay' && (
            <div className="product-howto-content">
              <div className="howto-steps-grid">
                {product.howToPlay.map((item) => (
                  <div key={item.step} className="howto-step-card">
                    <div className="howto-step-num">{item.step}</div>
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="difficulty-table-card">
                <div className="difficulty-table-header">
                  <Clock size={16} />
                  <h4>Difficulty Modes &amp; Pacing</h4>
                </div>
                <div className="difficulty-table-wrap">
                  <table className="difficulty-table">
                    <thead>
                      <tr>
                        <th>Mode</th>
                        <th>Starting Lives</th>
                        <th>Reaction Timer</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.difficultyModes.map((row) => (
                        <tr key={row.mode}>
                          <td><strong>{row.mode}</strong></td>
                          <td>{row.lives}</td>
                          <td className="mono-cell">{row.timer}</td>
                          <td>{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="howto-tip-banner">
                  <Smile size={16} />
                  <span>
                    <strong>Tip for Parents:</strong> Turn on <strong>Kid Mode</strong> in Settings to show friendly educational facts about birds, animals, and everyday objects during rounds.
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'playstore' && (
            <div className="product-compliance-content">
              <div className="compliance-intro-bar">
                <div>
                  <h4>Google Play App Content &amp; Store Listing Summary</h4>
                  <p>
                    Transparent disclosure of every Google Play Console requirement for <strong>{product.name}</strong> (v{product.version}), published by <strong>DevThrone Technologies</strong>.
                  </p>
                </div>
                <a
                  href={product.privacyPolicyUrl}
                  onClick={handleOpenPolicy}
                  className="btn-primary"
                >
                  <ShieldCheck size={15} />
                  <span>Open Full Privacy Policy</span>
                </a>
              </div>

              <div className="compliance-grid">
                {product.playStoreDeclarations.map((item) => (
                  <div key={item.title} className="compliance-card">
                    <div className="compliance-card-top">
                      <h5>{item.title}</h5>
                      <span className="compliance-status-badge">{item.status}</span>
                    </div>
                    <p>{item.detail}</p>
                    {item.link && (
                      <a
                        href={item.link}
                        onClick={handleOpenPolicy}
                        className="compliance-card-link"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <div className="developer-contact-strip">
                <div>
                  <strong>Official Developer Contact:</strong> DevThrone Technologies ·{' '}
                  <a href={`mailto:${email}`}>{email}</a> ·{' '}
                  <a href={`tel:${phoneRaw}`}>{phone}</a>
                </div>
                <a
                  href={product.privacyPolicyUrl}
                  onClick={handleOpenPolicy}
                  className="compliance-card-link"
                >
                  <span>devthrone.com{product.privacyPolicyUrl}</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Screenshot Lightbox */}
      {lightboxIndex !== null && screenshots[lightboxIndex] && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} screenshot preview`}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="screenshot-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close screenshot preview"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lightbox-nav-btn prev"
              onClick={() => setLightboxIndex((lightboxIndex - 1 + screenshots.length) % screenshots.length)}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={22} />
            </button>

            <figure className="lightbox-figure">
              <img
                src={encodeURI(screenshots[lightboxIndex].src)}
                alt={`${product.name} — ${screenshots[lightboxIndex].title}`}
              />
              <figcaption>
                <strong>{screenshots[lightboxIndex].title}</strong>
                <span>{screenshots[lightboxIndex].caption}</span>
                <small>{lightboxIndex + 1} / {screenshots.length}</small>
              </figcaption>
            </figure>

            <button
              type="button"
              className="lightbox-nav-btn next"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % screenshots.length)}
              aria-label="Next screenshot"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
