import { Asterisk, Check, ShieldCheck, Terminal, Cpu, Zap, ArrowRight } from 'lucide-react'

export default function Fleet() {
  return (
    <section id="fleet" className="container section-pad">
      <div className="fleet-spotlight">
        <div className="fleet-inner-grid">
          <div>
            <div className="fleet-badge">
              <ShieldCheck size={14} />
              <span>ENTERPRISE FLEET INFRASTRUCTURE</span>
            </div>
            <h2 className="fleet-title">
              Powering 200+ Live Multi-Domain Websites with Zero Downtime
            </h2>
            <p className="fleet-desc">
              DevThrone specializes in high-scale infrastructure management. We engineer, deploy, monitor, and optimize an active network of over 200 production web applications, backed by automated Cloudflare edge caching, centralized SEO content routing, and enterprise security firewalls.
            </p>

            <div className="fleet-capabilities-list">
              <div className="fleet-capability-item">
                <Check size={16} className="fleet-cap-icon" />
                <div>
                  <strong>Proprietary SEO Content Placement Engine:</strong> Custom-built centralized console allowing rapid, automated distribution of targeted meta structures, programmatic schema, and rich content across 200+ distinct domains.
                </div>
              </div>

              <div className="fleet-capability-item">
                <Check size={16} className="fleet-cap-icon" />
                <div>
                  <strong>Cloudflare Edge &amp; DNS Hardening:</strong> Global CDN edge cache purging, instant SSL automation, DNS failover, rate limiting, and DDoS mitigation safeguarding millions of monthly user requests.
                </div>
              </div>

              <div className="fleet-capability-item">
                <Check size={16} className="fleet-cap-icon" />
                <div>
                  <strong>Cross-Functional Squad Orchestration:</strong> Unified sprint coordination linking developers, SEO analysts, content strategists, and UI designers under centralized technical oversight.
                </div>
              </div>
            </div>

            <div style={{ marginTop: '28px' }}>
              <a href="#contact" className="btn-primary">
                <span>Scale Your Multi-Site Infrastructure</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="fleet-visual-card">
            <div className="fleet-stat-row">
              <div className="fleet-sub-stat">
                <strong>200+</strong>
                <span>Active Live Domains</span>
              </div>
              <div className="fleet-sub-stat">
                <strong>99.9%</strong>
                <span>Fleet Uptime Rate</span>
              </div>
              <div className="fleet-sub-stat">
                <strong>6 Services</strong>
                <span>Web · App · SEO · AI · Ad · Ops</span>
              </div>
              <div className="fleet-sub-stat">
                <strong>1 Central</strong>
                <span>Management Console</span>
              </div>
            </div>

            <div className="fleet-terminal-box">
              <div className="term-line-green">$ devthrone-fleet --status --cluster-all</div>
              <div>[SYSTEM] 200+ production domains online and synchronized.</div>
              <div className="term-line-lime">[CDN] Cloudflare edge cache hit ratio: 98.4%</div>
              <div className="term-line-cyan">[SEO] Content placement &amp; schema syndication active.</div>
              <div className="term-line-gold" style={{ color: 'var(--accent)' }}>[AI] Automated traffic telemetry &amp; health diagnostics normal.</div>
              <div>[SECURITY] Zero detected breaches · SSL certificates active.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
