import { ArrowRight, CheckCircle2, GitPullRequest, Layers, Rocket, ShieldCheck } from 'lucide-react'
import { workProcess } from '../data/company'

export default function Process() {
  return (
    <section id="methodology" className="section-pad" style={{ background: 'var(--bg-card-subtle)' }}>
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Rocket size={14} />
            <span>HOW DEVTHRONE DELIVERS</span>
          </div>
          <h2 className="section-title">
            Our Proven 4-Step <br />
            <span style={{ color: 'var(--accent)' }}>Execution Framework.</span>
          </h2>
          <p className="section-subtitle">
            A disciplined, transparent delivery methodology engineered to eliminate risk, maintain rapid momentum, and ensure world-class software delivery.
          </p>
        </div>

        <div className="process-grid">
          {workProcess.map((proc, idx) => (
            <div key={idx} className="process-card">
              <div className="process-step-num">{proc.step}</div>
              <h3 className="process-step-title">{proc.title}</h3>
              <p className="process-step-desc">{proc.desc}</p>
              <div className="process-progress-bar" />
            </div>
          ))}
        </div>

        {/* Bottom guarantee strip */}
        <div className="process-assurance-strip">
          <div className="assurance-item">
            <CheckCircle2 size={18} style={{ color: 'var(--accent)' }} />
            <span>Direct Access to Senior Technical Leadership</span>
          </div>
          <div className="assurance-item">
            <CheckCircle2 size={18} style={{ color: 'var(--accent)' }} />
            <span>Agile Weekly Milestone Reviews &amp; Demos</span>
          </div>
          <div className="assurance-item">
            <CheckCircle2 size={18} style={{ color: 'var(--accent)' }} />
            <span>Enterprise-Grade Code Ownership &amp; IP Protection</span>
          </div>
        </div>
      </div>
    </section>
  )
}
