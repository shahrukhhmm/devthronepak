import { useEffect } from 'react'
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  WifiOff,
  Ban,
  Baby,
  Database,
  Trash2,
  Building2,
  Landmark,
  HeartPulse,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'
import { companyLegalName, email, contactEmail, phone, phoneRaw, address } from '../data/site'
import { chidiyaUddProduct } from '../data/products'

const EFFECTIVE_DATE = 'December 22, 2026'

export default function PrivacyPolicy({ onBackHome }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleBack = (e) => {
    if (onBackHome) {
      e.preventDefault()
      onBackHome('/')
    }
  }

  return (
    <section className="privacy-page section-pad">
      <div className="container privacy-container">
        <div className="privacy-nav-row">
          <a href="/" onClick={handleBack} className="btn-secondary privacy-back-btn">
            <ArrowLeft size={15} />
            <span>Back to DevThrone</span>
          </a>
          <span className="privacy-updated-pill">Effective Date: {EFFECTIVE_DATE}</span>
        </div>

        <header className="privacy-header-card">
          <div className="eyebrow">
            <ShieldCheck size={14} />
            <span>GOOGLE PLAY &amp; PRIVACY COMPLIANCE</span>
          </div>
          <h1 className="privacy-title">
            Privacy Policy — <span style={{ color: 'var(--accent)' }}>{chidiyaUddProduct.name}</span>
          </h1>
          <p className="privacy-lead">
            <strong>{chidiyaUddProduct.name}</strong> (version {chidiyaUddProduct.version}) is an offline-first, family-friendly reaction game developed and published by <strong>{companyLegalName}</strong>. This Privacy Policy also serves as our official Google Play Console disclosure for the app and explains how data is handled.
          </p>

          <div className="privacy-summary-pills">
            <span><WifiOff size={13} /> 100% Offline Gameplay</span>
            <span><Lock size={13} /> No Account / Sign-In</span>
            <span><Ban size={13} /> No Ads Active</span>
            <span><Database size={13} /> No Personal Data Collected</span>
            <span><Baby size={13} /> Kid &amp; Family Friendly</span>
          </div>
        </header>

        <div className="privacy-sections-stack">
          <article className="privacy-block">
            <h2><Database size={18} /> 1. Information We Collect (Data Safety)</h2>
            <p>
              <strong>{chidiyaUddProduct.name} does not collect, transmit, sell, or share any personal information.</strong>
            </p>
            <ul>
              <li>No names, email addresses, phone numbers, precise locations, photos, contacts, or device identifiers are collected.</li>
              <li>No account creation, login, or sign-in details are required to use any feature of the app.</li>
              <li>No third-party analytics, crash-reporting, or tracking SDKs are active in this release.</li>
              <li>The Android application does not request the <code>INTERNET</code> permission or sensitive runtime permissions (camera, microphone, location, contacts, storage).</li>
            </ul>
          </article>

          <article className="privacy-block">
            <h2><Lock size={18} /> 2. Data Stored Locally on Your Device</h2>
            <p>
              To preserve your gameplay progress between sessions, the app stores non-personal game state strictly on your device using Android local storage (<code>SharedPreferences</code>). This data never leaves your device:
            </p>
            <ul>
              <li>High scores (Solo and 2-Player modes), total games played, correct/wrong answer counts, and best reaction time.</li>
              <li>Total stars earned, unlocked characters, current/completed levels (1–30), achievements, and daily challenge progress.</li>
              <li>User preferences: selected language (English, Roman Urdu, or Urdu), sound toggle, haptic feedback toggle, Kid Mode toggle, and selected background theme.</li>
            </ul>
          </article>

          <article className="privacy-block">
            <h2><Trash2 size={18} /> 3. How to Delete Your Data</h2>
            <p>
              Because all data is stored locally on your device and we maintain no servers or user accounts, you have complete control over your data at all times. You can permanently delete all saved game data by:
            </p>
            <ul>
              <li>Opening Android <strong>Settings → Apps → Chidiya Udd → Storage &amp; cache → Clear storage</strong>, or</li>
              <li>Uninstalling the app from your device.</li>
            </ul>
          </article>

          <article className="privacy-block">
            <h2><Ban size={18} /> 4. Advertising &amp; In-App Purchases</h2>
            <p>
              <strong>{chidiyaUddProduct.name}</strong> (version {chidiyaUddProduct.version}) contains <strong>no advertisements</strong> and <strong>no in-app purchases</strong>. Banner, interstitial, rewarded, and app-open ad formats are disabled in code, and no advertising SDK is enabled.
            </p>
            <p>
              If any future version introduces optional ads or online features, this Privacy Policy and the Google Play Data Safety section will be updated prior to release, and any ads shown to children or families will strictly follow Google Play Families Policy requirements.
            </p>
          </article>

          <article className="privacy-block">
            <h2><Baby size={18} /> 5. Children’s Privacy &amp; Target Audience</h2>
            <p>
              {chidiyaUddProduct.name} is designed to be safe and enjoyable for <strong>children, parents, and players of all ages</strong>. The game includes an optional Kid Mode with educational fun facts.
            </p>
            <ul>
              <li>No user-generated content, public chat, or social networking features.</li>
              <li>No external links inside active gameplay screens.</li>
              <li>No personal data collection from children or adults (aligned with COPPA and Google Play Families Policy principles).</li>
              <li>Parents and guardians may review or clear local progress at any time via device settings.</li>
            </ul>
          </article>

          <article className="privacy-block">
            <h2><ShieldCheck size={18} /> 6. Google Play App Content Declarations</h2>
            <div className="privacy-declarations-grid">
              <div className="privacy-decl-item">
                <h3><Building2 size={15} /> Government Apps</h3>
                <p>Not affiliated with, endorsed by, or representing any government entity.</p>
              </div>
              <div className="privacy-decl-item">
                <h3><Landmark size={15} /> Financial Features</h3>
                <p>Contains no banking, lending, crypto, wallet, or real-money financial features.</p>
              </div>
              <div className="privacy-decl-item">
                <h3><HeartPulse size={15} /> Health Features</h3>
                <p>Contains no medical, diagnostic, fitness, or health tracking features.</p>
              </div>
              <div className="privacy-decl-item">
                <h3><Lock size={15} /> Sign-In Details</h3>
                <p>No login or special credentials required. All content is open offline.</p>
              </div>
            </div>
          </article>

          <article className="privacy-block">
            <h2><ShieldCheck size={18} /> 7. Website Privacy (devthrone.com)</h2>
            <p>
              If you visit <strong>devthrone.com</strong> and choose to contact us using our inquiry form, email, phone, or WhatsApp, we only use the contact details you voluntarily submit to respond to your project inquiry or app support request. We do not sell your contact information to third parties.
            </p>
          </article>

          <article className="privacy-block">
            <h2><ShieldCheck size={18} /> 8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect app updates, new features, or legal/Google Play policy changes. Updated versions will be posted at this URL with a revised effective date.
            </p>
          </article>

          <article className="privacy-block privacy-contact-block">
            <h2><Mail size={18} /> 9. Contact Us (Developer Support)</h2>
            <p>
              If you have any questions about this Privacy Policy, {chidiyaUddProduct.name}, or our data practices, please contact {companyLegalName}:
            </p>
            <div className="privacy-contact-grid">
              <a href={`mailto:${email}`} className="privacy-contact-link">
                <Mail size={15} />
                <span>{email}</span>
              </a>
              <a href={`mailto:${contactEmail}`} className="privacy-contact-link">
                <Mail size={15} />
                <span>{contactEmail}</span>
              </a>
              <a href={`tel:${phoneRaw}`} className="privacy-contact-link">
                <Phone size={15} />
                <span>{phone}</span>
              </a>
              <div className="privacy-contact-link static">
                <MapPin size={15} />
                <span>{address}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
