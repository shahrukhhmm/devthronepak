import { Check, Cpu, Sparkles, TrendingUp, Search, Smartphone, Globe, Cloud, Database, BarChart, Rocket } from 'lucide-react'
import { skillCategories } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Cpu size={14} />
            <span>FULL-SPECTRUM TECHNOLOGY &amp; GROWTH STACK</span>
          </div>
          <h2 className="section-title">
            Enterprise Stacks, AI &amp; <br />
            <span style={{ color: 'var(--accent)' }}>Performance Marketing Toolkit.</span>
          </h2>
          <p className="section-subtitle">
            Over 6 years in the market, DevThrone has refined a battle-tested ecosystem spanning modern software engineering frameworks, high-ROI marketing platforms, AI pipelines, and high-availability cloud infrastructure.
          </p>
        </div>

        <div className="skills-categories-grid">
          {skillCategories.map(cat => {
            const Icon = cat.icon
            return (
              <div key={cat.title} className="skill-category-card">
                <div className="skill-cat-header">
                  <div className="skill-cat-icon">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="skill-cat-title">{cat.title}</h3>
                    {cat.badge && (
                      <span style={{ 
                        fontFamily: 'var(--font-mono)', 
                        fontSize: '9.5px', 
                        fontWeight: 700, 
                        color: 'var(--accent)',
                        letterSpacing: '0.05em'
                      }}>
                        {cat.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="skill-items-list">
                  {cat.skills.map(sk => (
                    <span key={sk} className="skill-pill">
                      <Check size={12} style={{ color: 'var(--accent)' }} />
                      <span>{sk}</span>
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Stack Assurance Strip */}
        <div className="services-cta-banner" style={{ marginTop: '36px' }}>
          <div className="services-cta-content">
            <span className="banner-pill">HYBRID SYNERGY</span>
            <h3>Engineering + Growth + AI under unified leadership</h3>
            <p>
              We don't just write code — we build systems that rank #1 on Google, convert ad traffic through targeted funnels, and automate operations with custom AI agents.
            </p>
          </div>
          <a href="#contact" className="btn-primary" style={{ flexShrink: 0 }}>
            <span>Build Your Custom Stack</span>
            <Rocket size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
