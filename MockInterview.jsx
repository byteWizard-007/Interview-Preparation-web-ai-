import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaMicrophone, FaChartLine, FaBrain, FaCommentDots, FaChalkboardTeacher, FaRegClock } from 'react-icons/fa'
import { Reveal, SectionHead } from '../components/Shared.jsx'
import ConfidenceRing from '../components/ConfidenceRing.jsx'

const tracks = [
  { name: 'Frontend Developer', duration: '25 min', questions: 8 },
  { name: 'Backend Engineer', duration: '30 min', questions: 10 },
  { name: 'HR & Behavioral', duration: '20 min', questions: 6 },
  { name: 'System Design', duration: '35 min', questions: 4 },
]

export default function MockInterview() {
  const [started, setStarted] = useState(false)
  const [selected, setSelected] = useState(tracks[0])

  return (
    <div className="page-shell">
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SectionHead
            eyebrow="AI Mock Interviews"
            title="Practice the interview before it happens"
            desc="Choose a track, speak your answers, and get an instant breakdown of your confidence, clarity and technical depth."
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <Reveal>
            <div className="glass-card-solid" style={{ padding: 28 }}>
              <h3 style={{ marginBottom: 18 }}>Choose an interview track</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {tracks.map(t => (
                  <button
                    key={t.name}
                    onClick={() => setSelected(t)}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '16px 18px', borderRadius: 14, textAlign: 'left',
                      border: selected.name === t.name ? '1.5px solid var(--blue)' : '1.5px solid var(--line)',
                      background: selected.name === t.name ? 'rgba(47,111,237,0.06)' : 'rgba(255,255,255,0.6)',
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{t.name}</span>
                    <span style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', gap: 12 }}>
                      <span><FaRegClock style={{ marginRight: 4 }} />{t.duration}</span>
                      <span>{t.questions} Qs</span>
                    </span>
                  </button>
                ))}
              </div>
              <button className="btn btn-primary btn-block" style={{ marginTop: 24 }} onClick={() => setStarted(true)}>
                <FaMicrophone size={13} /> Start {selected.name} Mock Interview
              </button>
              <p style={{ fontSize: 12.5, marginTop: 12, textAlign: 'center' }}>
                Uses your microphone. Nothing is stored without your permission.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {!started ? (
              <div className="glass-card" style={{ padding: 28, height: '100%', display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <ConfidenceRing value={0} size={140} stroke={12} label="Ready" sublabel="Waiting to start" animateIn={false} />
                <p style={{ maxWidth: 300 }}>Your live confidence, clarity and structure scores will appear here once you start the session.</p>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="chip chip-green">● Session Live</span>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>Question 1 of {selected.questions}</span>
                </div>
                <div className="glass-card-solid" style={{ padding: 18, fontSize: 15 }}>
                  "Walk me through a challenging bug you fixed and how you approached debugging it."
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <ConfidenceRing value={87} size={140} stroke={12} sublabel="Live Confidence" />
                </div>
                <div className="grid grid-3" style={{ gap: 10 }}>
                  {[['Clarity', 84], ['Pace', 90], ['Structure', 79]].map(([l, v]) => (
                    <div key={l} className="glass-card-solid" style={{ padding: 12, textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }} className="gradient-text">{v}%</div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{l}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </Reveal>
        </div>
        <style>{`@media (max-width: 900px) { .section .container[style] { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="How scoring works" title="Five signals, one honest score" />
          <div className="grid grid-4">
            {[
              [FaMicrophone, 'Voice Delivery', 'Pace, tone and filler-word tracking.'],
              [FaChartLine, 'Confidence', 'How steady and assured your delivery sounds.'],
              [FaBrain, 'Content Depth', 'Whether your answer actually addresses the question.'],
              [FaCommentDots, 'Structure', 'Clear beginning, middle and end — STAR-aware scoring.'],
            ].map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="glass-card-solid" style={{ padding: 24 }}>
                <span style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(47,111,237,0.1)', color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                  <Icon />
                </span>
                <h3 style={{ fontSize: 16 }}>{t}</h3>
                <p style={{ fontSize: 13.5, marginTop: 6 }}>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
