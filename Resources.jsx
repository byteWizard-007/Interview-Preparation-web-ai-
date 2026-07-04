import { FaChalkboardTeacher, FaFileAlt, FaRoute, FaBrain, FaCommentDots, FaBuilding } from 'react-icons/fa'
import { Reveal, SectionHead } from '../components/Shared.jsx'
import { resources } from '../data/misc.js'

const icons = [FaChalkboardTeacher, FaFileAlt, FaRoute, FaBrain, FaCommentDots, FaBuilding]

export default function Resources() {
  return (
    <div className="page-shell">
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SectionHead eyebrow="Resources" title="Guides for every stage of your prep" desc="Beyond questions — the frameworks, templates and drills that make preparation stick." />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-3">
            {resources.map((r, i) => {
              const Icon = icons[i % icons.length]
              return (
                <Reveal key={r.title} delay={i * 0.06} className="glass-card-solid" style={{ padding: 30 }}>
                  <span style={{
                    width: 52, height: 52, borderRadius: 14, background: 'var(--gradient-primary)', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21, marginBottom: 18,
                  }}>
                    <Icon />
                  </span>
                  <h3 style={{ fontSize: 19, marginBottom: 10 }}>{r.title}</h3>
                  <p style={{ fontSize: 14.5, marginBottom: 16 }}>{r.desc}</p>
                  <a href="#" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--blue)' }}>Explore guide →</a>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
