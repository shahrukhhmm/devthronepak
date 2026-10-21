import { 
  Building2, 
  Copy, 
  ExternalLink, 
  FileDown, 
  Globe, 
  Mail, 
  MapPin, 
  MessageCircle, 
  MessageSquare, 
  Phone, 
  Send, 
  Sparkles, 
  Clock 
} from 'lucide-react'
import { 
  email, 
  phone, 
  phoneRaw, 
  altPhone, 
  altPhoneRaw, 
  whatsappUrl, 
  address, 
  companyProfilePdf, 
  companyName, 
  companyLegalName 
} from '../data/site'

export default function Contact({ copyToClipboard, showToast }) {
  const handleContactSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = form.get('name') || ''
    const userEmail = form.get('email') || ''
    const serviceType = form.get('service') || 'General Inquiry'
    const subject = encodeURIComponent(`DevThrone Project Inquiry: ${serviceType} from ${name}`)
    const message = encodeURIComponent(
      `Hello DevThrone Team,\n\nI would like to discuss a project with DevThrone.\n\nClient Name: ${name}\nClient Email: ${userEmail}\nService Required: ${serviceType}\n\nProject Scope & Details:\n${form.get('message')}\n\nBest regards,\n${name}`
    )
    window.location.href = `mailto:${email}?subject=${subject}&body=${message}`
    showToast('Opening your email client to send request...')
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container">
        <div className="contact-section-inner">
          <div className="contact-info-col">
            <div className="eyebrow">
              <MessageSquare size={14} />
              <span>START YOUR PROJECT</span>
            </div>
            <h2 className="section-title" style={{ marginBottom: '16px' }}>
              Let’s Engineer Something <br />
              <span style={{ color: 'var(--accent)' }}>Extraordinary Together.</span>
            </h2>
            <p className="contact-desc">
              Have a web application, mobile app, technical SEO roadmap, digital marketing campaign, or AI automation project in mind? Reach out to DevThrone today for a free architectural consultation and quote.
            </p>

            <div className="contact-quick-cards">
              {/* Email Box */}
              <div className="quick-contact-box">
                <div className="quick-contact-meta">
                  <div className="quick-contact-icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="quick-contact-title">DIRECT EMAIL</span>
                    <a href={`mailto:${email}`} className="quick-contact-val">
                      {email}
                    </a>
                  </div>
                </div>
                <button
                  id="contact-copy-email-btn"
                  onClick={() => copyToClipboard(email, 'Email')}
                  className="copy-btn"
                  title="Copy Email"
                  aria-label="Copy email address to clipboard"
                >
                  <Copy size={13} />
                  <span>Copy</span>
                </button>
              </div>

              {/* Phone / WhatsApp Box */}
              <div className="quick-contact-box">
                <div className="quick-contact-meta">
                  <div className="quick-contact-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="quick-contact-title">PHONE / WHATSAPP</span>
                    <a href={`tel:${phoneRaw}`} className="quick-contact-val">
                      {phone}
                    </a>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="copy-btn"
                  style={{ color: 'var(--success)', borderColor: 'var(--success-border)' }}
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Office Location */}
              <div className="quick-contact-box">
                <div className="quick-contact-meta">
                  <div className="quick-contact-icon" style={{ background: 'rgba(255, 196, 37, 0.15)', color: 'var(--accent)' }}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="quick-contact-title">DEVTHRONE HEADQUARTERS</span>
                    <span className="quick-contact-val" style={{ fontSize: '11.5px', lineHeight: '1.4' }}>
                      {address}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(address, 'Address')}
                  className="copy-btn"
                  title="Copy Office Address"
                >
                  <Copy size={13} />
                  <span>Copy</span>
                </button>
              </div>
            </div>

            {/* Business Hours & PDF */}
            <div className="contact-company-badges" style={{ marginTop: 'auto', paddingTop: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                <Clock size={15} style={{ color: 'var(--accent)' }} />
                <span>Mon – Sat: 9:00 AM – 7:00 PM (PKT / UTC+5) · Global Client Coverage</span>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href={companyProfilePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                  style={{ fontSize: '12px', padding: '9px 16px' }}
                >
                  <FileDown size={14} />
                  <span>Download Company Profile (PDF)</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                  style={{ fontSize: '12px', padding: '9px 16px' }}
                >
                  <MessageCircle size={14} />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Company Inquiry Form */}
          <div className="contact-form-col">
            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">FULL NAME / COMPANY</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. John Doe (Acme Corp)"
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">BUSINESS EMAIL</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-service">SERVICE OF INTEREST</label>
                <select id="contact-service" name="service" className="form-control" defaultValue="Web & SaaS Engineering">
                  <option value="Web & SaaS Engineering">Web &amp; SaaS Platform Engineering</option>
                  <option value="Mobile App Development">Mobile App Development (iOS &amp; Android)</option>
                  <option value="Technical SEO & Search Dominance">Technical SEO &amp; Organic Growth</option>
                  <option value="Digital Marketing & Paid Advertising">Digital Marketing &amp; Paid Advertising (Ads/CRO)</option>
                  <option value="AI Solutions & RAG Integrations">AI Solutions &amp; RAG Integrations</option>
                  <option value="Cloud DevOps & 200+ Fleet Management">Cloud DevOps &amp; Fleet Management</option>
                  <option value="Complete Custom Digital Transformation">Complete Custom Digital Transformation</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">PROJECT DETAILS &amp; TIMELINE</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your project requirements, target goals, deliverables, or current infrastructure..."
                  className="form-control"
                />
              </div>

              <button id="contact-submit-btn" type="submit" className="btn-submit-message" aria-label="Submit project inquiry">
                <span>Send DevThrone Project Inquiry</span>
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
