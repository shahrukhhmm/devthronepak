import { Asterisk, Award, CheckCircle2, Globe, Rocket, ShieldCheck, Users } from 'lucide-react'
import { companyStats, companyValues } from '../data/company'
import { email, phone, logoPath, companyLegalName } from '../data/site'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Asterisk size={14} />
            <span>ABOUT DEVTHRONE</span>
          </div>
          <h2 className="section-title">
            Architecting the Future of <br />
            <span style={{ color: 'var(--accent)' }}>Software, Search &amp; Scalability.</span>
          </h2>
          <p className="section-subtitle">
            DevThrone is a modern technology and digital acceleration agency founded on engineering rigour, data-driven marketing, and relentless execution.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card-left">
            <div className="about-brand-header">
              <img 
                src={logoPath} 
                alt="DevThrone" 
                className="about-brand-logo" 
                width="48" 
                height="48" 
              />
              <div>
                <h3 className="about-brand-title">DevThrone Technologies</h3>
                <span className="about-brand-sub">Premier Technology &amp; Digital Growth Agency</span>
              </div>
            </div>

            <p className="about-lead-quote">
              "We engineer digital ecosystems where high-performing code meets market-dominating visibility."
            </p>
            <p className="about-text-p">
              DevThrone empowers global enterprises, startups, and high-growth brands by designing, building, and operating mission-critical software systems. Our cross-functional teams bring deep specialized craftsmanship across full-stack web platforms, iOS &amp; Android mobile apps, ranking-first technical SEO, programmatic marketing, and intelligent AI integrations.
            </p>
            <p className="about-text-p">
              With battle-hardened experience managing an active fleet of over 200+ production websites and deploying high-throughput applications for international clients across UAE, Pakistan, and worldwide markets, we stand as your dedicated long-term technology partner.
            </p>

            <div className="about-tags-row">
              <span className="about-tag-pill">Web &amp; SaaS Systems</span>
              <span className="about-tag-pill">iOS &amp; Android Apps</span>
              <span className="about-tag-pill">Technical SEO</span>
              <span className="about-tag-pill">Digital Growth Marketing</span>
              <span className="about-tag-pill">AI &amp; RAG Systems</span>
              <span className="about-tag-pill">Multi-Domain Fleet DevOps</span>
            </div>
          </div>

          <div className="about-pillars-grid">
            {companyValues.map((val, idx) => {
              const IconComp = val.icon
              return (
                <div key={idx} className={`pillar-card pillar-${idx + 1}`}>
                  <div className="pillar-icon">
                    <IconComp size={22} />
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
