import { useState } from 'react'
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaPaperPlane } from 'react-icons/fa'
import { Reveal, SectionHead } from '../components/Shared.jsx'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <div className="page-shell">
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Contact" title="We'd love to hear from you" desc="Questions about the platform, partnerships, or feedback — reach out any time." />

          <div className="grid contact-grid" style={{ gridTemplateColumns: '1fr 1.3fr', gap: 40 }}>
            <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                [FaMapMarkerAlt, 'Location', 'Coimbatore, Tamil Nadu, India'],
                [FaEnvelope, 'Email', 'hello@interviewprep.ai'],
                [FaPhoneAlt, 'Phone', '+91 90000 12345'],
              ].map(([Icon, label, val]) => (
                <div key={label} className="glass-card-solid" style={{ padding: 22, display: 'flex', gap: 16, alignItems: 'center' }}>
                  <span style={{ width: 46, height: 46, borderRadius: 13, background: 'rgba(47,111,237,0.1)', color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon />
                  </span>
                  <div>
                    <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{label}</div>
                    <div style={{ fontWeight: 600 }}>{val}</div>
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="glass-card" style={{ padding: 34 }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <h3 style={{ marginBottom: 10 }}>Message sent ✅</h3>
                  <p>Thanks for reaching out — our team will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                  <div className="grid grid-2" style={{ gap: 18 }}>
                    <div className="field">
                      <label>Name</label>
                      <input required placeholder="Your full name" />
                    </div>
                    <div className="field">
                      <label>Email</label>
                      <input required type="email" placeholder="you@example.com" />
                    </div>
                  </div>
                  <div className="field">
                    <label>Subject</label>
                    <input required placeholder="What is this about?" />
                  </div>
                  <div className="field">
                    <label>Message</label>
                    <textarea required placeholder="Tell us more..." />
                  </div>
                  <button className="btn btn-primary btn-block" type="submit">
                    Send Message <FaPaperPlane size={13} />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .contact-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </div>
  )
}
