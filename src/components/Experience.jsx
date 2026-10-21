import { 
  Award, 
  Briefcase, 
  Check, 
  FileDown, 
  Rocket, 
  ShieldCheck, 
  Globe2, 
  TrendingUp, 
  Building2, 
  ArrowRight, 
  Sparkles,
  Layers,
  CheckCircle2
} from 'lucide-react'
import { companyProfilePdf, whatsappUrl } from '../data/site'
import { devthroneMilestones } from '../data/company'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>6 YEARS IN THE MARKET · 2020 – 2026</span>
          </div>
          <h2 className="section-title">
            6+ Years of Proven Industry Execution <br />
            <span style={{ color: 'var(--accent)' }}>&amp; Enterprise Impact.</span>
          </h2>
          <p className="section-subtitle">
            Since 2020, DevThrone has operated as a full-service technology and digital growth engine. We have architected, launched, scaled, and managed complex software architectures, mobile apps, marketing funnels, and enterprise fleets worldwide.
          </p>
        </div>

        <div className="experience-layout">
          {/* Timeline Feed of DevThrone Company Milestones */}
          <div className="timeline-feed">
            {devthroneMilestones.map(milestone => (
              <div key={milestone.id} className="timeline-card">
                <div className="timeline-marker-dot" />
                <div className="timeline-card-inner">
                  <div className="timeline-top-row">
                    <h3 className="timeline-role">{milestone.title}</h3>
                    <div className="timeline-period-badge current">
                      {milestone.period}
                    </div>
                  </div>

                  <div className="timeline-company-row">
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>DEVTHRONE TECHNOLOGIES</span>
                    <span style={{ color: 'var(--text-muted)' }}>·</span>
                    <span className="company-loc">Global Client Footprint</span>
                    {milestone.scope && (
                      <>
                        <span style={{ color: 'var(--text-muted)' }}>·</span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '11px', fontWeight: 600 }}>{milestone.scope}</span>
                      </>
                    )}
                  </div>

                  <div className="timeline-bullets">
                    {milestone.highlights.map((bullet, i) => (
                      <div key={i} className="timeline-bullet-item">
                        <Check size={14} className="bullet-icon" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="timeline-stack-row">
                    {milestone.tags.map(tag => (
                      <span key={tag} className="stack-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar: DevThrone Proven Credentials */}
          <aside className="experience-sidebar">
            <div className="sidebar-box">
              <h3 className="sidebar-box-title">
                <ShieldCheck size={18} style={{ color: 'var(--accent)' }} />
                <span>The DevThrone Advantage</span>
              </h3>

              <div className="edu-entry">
                <div className="edu-degree">6+ Years Active Market Authority</div>
                <div className="edu-school">Continuous Delivery Since 2020</div>
                <div className="edu-date">Over half a decade engineering production systems that generate tangible revenue.</div>
              </div>

              <div className="edu-entry">
                <div className="edu-degree">200+ Live Multi-Domain Fleet</div>
                <div className="edu-school">Proprietary SEO &amp; Content Placement</div>
                <div className="edu-date">Orchestrating high-scale domain networks with automated edge caching and Cloudflare security.</div>
              </div>

              <div className="edu-entry">
                <div className="edu-degree">Full-Cycle Digital Integration</div>
                <div className="edu-school">Code + Marketing + AI Under 1 Roof</div>
                <div className="edu-date">No fragmented agencies: our software developers, paid media buyers, and SEOs work hand-in-hand.</div>
              </div>
            </div>

            <div className="sidebar-box" style={{ background: 'var(--bg-card-subtle)' }}>
              <h3 className="sidebar-box-title">
                <Award size={18} style={{ color: 'var(--accent)' }} />
                <span>Enterprise Credentials</span>
              </h3>
              <p style={{ fontSize: '12px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                <strong>Founded:</strong> 2020<br />
                <strong>Production Domains:</strong> 200+ Active Fleet<br />
                <strong>Core Disciplines:</strong> Web Systems, Mobile Apps, Technical SEO, Paid Marketing, AI / RAG, DevOps.<br />
                <strong>Global Reach:</strong> UAE, US, Europe, and Asia markets.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                <a
                  href={companyProfilePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-header-cv"
                  style={{ display: 'flex', justifyContent: 'center', borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--accent-soft)' }}
                >
                  <FileDown size={14} />
                  <span>Download DevThrone Profile (PDF)</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                  style={{ display: 'flex', justifyContent: 'center', fontSize: '11.5px', padding: '9px 12px' }}
                >
                  <Rocket size={14} style={{ color: 'var(--accent)' }} />
                  <span>Consult with Our Leadership</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
