import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>FULL-SPECTRUM DIGITAL CAPABILITIES</span>
          </div>
          <h2 className="section-title">
            Engineering, Growth &amp; Intelligence <br />
            <span style={{ color: 'var(--accent)' }}>Under One Roof.</span>
          </h2>
          <p className="section-subtitle">
            From high-throughput web applications and native mobile apps to AI pipelines, rank-dominating SEO, and omnichannel digital marketing — DevThrone drives real business transformation.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <div key={service.id} className="service-card" id={`service-${service.id}`}>
                <div className="service-top-row">
                  <div className="service-icon-box">
                    <IconComponent size={24} />
                  </div>
                  <span className="service-badge">{service.badge}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-tagline">{service.tagline}</p>
                <p className="service-description">{service.description}</p>

                <div className="service-deliverables">
                  <span className="deliverables-heading">Key Capabilities:</span>
                  <ul className="deliverables-list">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="deliverable-item">
                        <CheckCircle2 size={14} className="deliverable-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-card-footer">
                  <a href="#contact" className="service-cta-link">
                    <span>Inquire About This Service</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* Highlight Banner / CTA */}
        <div className="services-cta-banner">
          <div className="services-cta-content">
            <span className="banner-pill">CUSTOM SOLUTIONS</span>
            <h3>Need a tailor-made digital solution or enterprise consultation?</h3>
            <p>Our senior architects, developers, and marketing strategists are ready to craft a bespoke roadmap for your business.</p>
          </div>
          <a href="#contact" className="btn-primary" style={{ flexShrink: 0 }}>
            <span>Book a Strategy Call</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
