import { FaQuoteLeft } from 'react-icons/fa'
import { Reveal, SectionHead } from '../components/Shared.jsx'
import ConfidenceRing from '../components/ConfidenceRing.jsx'
import { testimonials } from '../data/testimonials.js'

export default function SuccessStories() {
  return (
    <div className="page-shell">
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SectionHead eyebrow="Success Stories" title="From practice sessions to offer letters" desc="Real learners, real companies, real confidence scores." />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-3">
            {testimonials.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.05} className="glass-card-solid" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <FaQuoteLeft color="var(--blue)" opacity={0.35} size={22} />
                <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', flex: 1 }}>{s.story}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={s.avatar} alt={s.name} style={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{s.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{s.role} · {s.company}</div>
                  </div>
                  <ConfidenceRing value={s.score} size={46} stroke={5} label={`${s.score}`} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
