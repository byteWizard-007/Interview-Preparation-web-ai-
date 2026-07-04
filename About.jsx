import { FaBullseye, FaHeart, FaRocket, FaUsers } from 'react-icons/fa'
import { Reveal, SectionHead } from '../components/Shared.jsx'

export default function About() {
  return (
    <div className="page-shell">
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SectionHead
            eyebrow="About Us"
            title="We built the prep we wish we'd had"
            desc="InterviewPrep AI started as a small side project to help friends practice for placement season — it's now used by students and professionals preparing for interviews at 500+ companies."
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-4">
            {[
              [FaBullseye, 'Our Mission', 'Make high-quality interview prep accessible, structured and honest about what actually gets asked.'],
              [FaHeart, 'Our Values', 'No fluff, no false promises — just real questions, real feedback and real progress.'],
              [FaRocket, 'Our Approach', 'Combine a huge curated question bank with AI mock interviews that mirror real panels.'],
              [FaUsers, 'Our Community', '50,000+ learners helping each other through shared roadmaps and success stories.'],
            ].map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="glass-card-solid" style={{ padding: 26 }}>
                <span style={{ width: 46, height: 46, borderRadius: 13, background: 'var(--gradient-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                  <Icon />
                </span>
                <h3 style={{ fontSize: 17, marginBottom: 8 }}>{t}</h3>
                <p style={{ fontSize: 14 }}>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
            <h2 style={{ fontSize: 26, marginBottom: 14 }}>Privacy & Terms</h2>
            <p style={{ maxWidth: 620, margin: '0 auto' }}>
              We only use your practice data to personalize your roadmap and mock interview feedback. Full Privacy
              Policy and Terms & Conditions documents are available on request while this demo platform is in preview.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
