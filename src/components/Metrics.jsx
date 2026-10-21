import { companyStats } from '../data/company'

export default function Metrics() {
  return (
    <section className="metrics-strip">
      <div className="container metrics-grid">
        {companyStats.map((stat, idx) => (
          <div key={idx} className="metric-item">
            <div className="metric-number">
              {stat.number}
            </div>
            <div className="metric-label">{stat.label}</div>
            <div className="metric-sub">{stat.sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
