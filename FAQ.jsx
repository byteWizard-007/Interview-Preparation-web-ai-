import { useState } from 'react'
import { Reveal, SectionHead } from '../components/Shared.jsx'
import { faqs } from '../data/misc.js'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <div className="page-shell">
      <section className="section">
        <div className="container" style={{ maxWidth: 780 }}>
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" desc="Everything you need to know about how InterviewPrep AI works." />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04} className="glass-card-solid" style={{ padding: '22px 26px', cursor: 'pointer' }} onClick={() => setOpen(open === i ? -1 : i)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600, fontSize: 16 }}>
                  {f.q}
                  <span style={{ transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.25s', fontSize: 22, color: 'var(--blue)' }}>+</span>
                </div>
                {open === i && <p style={{ marginTop: 14, fontSize: 15 }}>{f.a}</p>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
