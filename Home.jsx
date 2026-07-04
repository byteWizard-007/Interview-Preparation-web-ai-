import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import {
  FaArrowRight, FaMicrophone, FaChartLine, FaCommentDots, FaBrain,
  FaRoute, FaBuilding, FaChalkboardTeacher, FaFileAlt, FaQuoteLeft,
  FaCheckCircle, FaPlay,
} from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import ConfidenceRing from '../components/ConfidenceRing.jsx'
import { Reveal, SectionHead, CategoryCard, QuestionCard, RoadmapCard, BlogCard, Newsletter } from '../components/Shared.jsx'
import { categories } from '../data/categories.js'
import { questions } from '../data/questions.js'
import { testimonials } from '../data/testimonials.js'
import { companies, roadmaps, blogs, faqs, resources } from '../data/misc.js'

function useCountUp(target, duration = 1600) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          setValue(Math.floor(progress * target))
          if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.4 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return [ref, value]
}

function StatCard({ value, suffix, label }) {
  const [ref, count] = useCountUp(value)
  return (
    <Reveal className="glass-card-solid" style={{ padding: '32px 24px', textAlign: 'center' }}>
      <div ref={ref} style={{ fontFamily: 'var(--font-mono)', fontSize: 40, fontWeight: 600 }} className="gradient-text">
        {count.toLocaleString()}{suffix}
      </div>
      <p style={{ marginTop: 8, fontWeight: 500, color: 'var(--ink-soft)' }}>{label}</p>
    </Reveal>
  )
}

export default function Home() {
  return (
    <div className="page-shell">
      <Hero />
      <TrustedCompanies />
      <PlatformStats />
      <CategoriesSection />
      <FeaturedQuestions />
      <AIMockInterview />
      <WhyChoose />
      <Roadmaps />
      <SuccessStoriesCarousel />
      <ResourcesSection />
      <BlogSection />
      <FAQSection />
      <Newsletter />
    </div>
  )
}

function Hero() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', padding: '72px 0 100px' }}>
      <div className="blob" style={{ width: 460, height: 460, background: 'var(--sky)', top: -160, right: -120 }} />
      <div className="blob" style={{ width: 380, height: 380, background: 'var(--purple)', bottom: -140, left: -100 }} />

      <div className="container hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 48, alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <div>
          <Reveal className="eyebrow"><HiSparkles /> AI-Powered Interview Preparation</Reveal>
          <Reveal delay={0.05}>
            <h1 style={{ fontSize: 'clamp(34px, 5vw, 58px)', marginTop: 18 }}>
              Crack Your Dream Job with <span className="gradient-text">AI-Powered</span> Interview Preparation
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p style={{ fontSize: 17.5, marginTop: 22, maxWidth: 520 }}>
              Prepare for technical, HR, aptitude, and behavioral interviews with thousands of curated interview questions, AI mock interviews, and personalized roadmaps.
            </p>
          </Reveal>
          <Reveal delay={0.2} style={{ display: 'flex', gap: 14, marginTop: 34, flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary">Start Learning <FaArrowRight size={13} /></Link>
            <Link to="/question-bank" className="btn btn-ghost">Explore Questions</Link>
          </Reveal>
          <Reveal delay={0.3} style={{ display: 'flex', gap: 28, marginTop: 44, flexWrap: 'wrap' }}>
            {[['50K+', 'Students'], ['10K+', 'Questions'], ['500+', 'Companies']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 600 }} className="gradient-text">{n}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>{l}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <HeroIllustration />
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function HeroIllustration() {
  return (
    <div style={{ position: 'relative', height: 460 }}>
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-card"
        style={{ position: 'absolute', inset: '10% 6% 10% 6%', padding: 26, display: 'flex', flexDirection: 'column', gap: 18 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <FaMicrophone />
          </span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>AI Mock Interview</div>
            <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>Live session · Frontend Role</div>
          </div>
          <span style={{ marginLeft: 'auto', width: 10, height: 10, borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 0 4px rgba(34,197,94,0.2)' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 60 }}>
          {[18, 34, 50, 28, 42, 60, 24, 46, 30, 52, 20, 38].map((h, i) => (
            <motion.span
              key={i}
              animate={{ height: [h * 0.4, h, h * 0.5] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08, ease: 'easeInOut' }}
              style={{ width: 6, borderRadius: 4, background: 'var(--gradient-primary)', display: 'inline-block' }}
            />
          ))}
        </div>

        <div className="glass-card-solid" style={{ padding: 14, fontSize: 13.5, color: 'var(--ink-soft)' }}>
          "Tell me about a time you optimized a slow React component."
        </div>

        <div style={{ display: 'flex', gap: 14, marginTop: 'auto', alignItems: 'center' }}>
          <ConfidenceRing value={92} size={72} stroke={7} sublabel="Confidence" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <MiniBar label="Clarity" value={88} />
            <MiniBar label="Structure" value={81} />
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="glass-card-solid"
        style={{ position: 'absolute', top: -6, right: -6, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}
      >
        <FaCheckCircle color="#22C55E" />
        <span style={{ fontSize: 13, fontWeight: 600 }}>Question matched to role</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="glass-card-solid"
        style={{ position: 'absolute', bottom: 6, left: -14, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}
      >
        <FaChartLine color="var(--blue)" />
        <span style={{ fontSize: 13, fontWeight: 600 }}>Score improved +18% this week</span>
      </motion.div>
    </div>
  )
}

function MiniBar({ label, value }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--muted)', marginBottom: 4 }}>
        <span>{label}</span><span>{value}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 4, background: 'rgba(47,111,237,0.1)' }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{ height: '100%', borderRadius: 4, background: 'var(--gradient-primary)' }}
        />
      </div>
    </div>
  )
}

function TrustedCompanies() {
  const loop = [...companies, ...companies]
  return (
    <section style={{ padding: '36px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        <p style={{ textAlign: 'center', fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24, fontFamily: 'var(--font-mono)' }}>
          Our learners now work at
        </p>
      </div>
      <div style={{ overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: 56, width: 'max-content' }}
        >
          {loop.map((c, i) => (
            <span key={i} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--muted-2)', whiteSpace: 'nowrap' }}>
              {c}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function PlatformStats() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="By the numbers" title="A platform trusted at scale" desc="Real outcomes from a growing community of interview-ready learners." />
        <div className="grid grid-4">
          <StatCard value={50000} suffix="+" label="Students Prepared" />
          <StatCard value={10000} suffix="+" label="Interview Questions" />
          <StatCard value={500} suffix="+" label="Companies Covered" />
          <StatCard value={95} suffix="%" label="Success Rate" />
        </div>
      </div>
    </section>
  )
}

function CategoriesSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHead eyebrow="Explore by topic" title="Practice exactly what your interview needs" desc="Twelve focused categories spanning core CS, languages, frameworks and soft skills." />
        <div className="grid grid-4">
          {categories.map((c, i) => <CategoryCard key={c.slug} category={c} index={i} />)}
        </div>
      </div>
    </section>
  )
}

function FeaturedQuestions() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Featured questions" title="Real questions from real interview loops" desc="Company-tagged questions so you know exactly what to expect." />
        <div className="grid grid-3">
          {questions.map((q, i) => <QuestionCard key={q.id} q={q} index={i} />)}
        </div>
        <Reveal style={{ textAlign: 'center', marginTop: 40 }}>
          <Link to="/question-bank" className="btn btn-outline">Browse Full Question Bank <FaArrowRight size={12} /></Link>
        </Reveal>
      </div>
    </section>
  )
}

function AIMockInterview() {
  const features = [
    { icon: FaMicrophone, title: 'AI Voice Interviews', desc: 'Answer out loud to realistic, role-specific questions.' },
    { icon: FaChartLine, title: 'Real-time Feedback', desc: 'Get scored the moment you finish speaking.' },
    { icon: FaBrain, title: 'Confidence Analysis', desc: 'AI reads pacing, tone and filler words.' },
    { icon: FaCommentDots, title: 'Communication Score', desc: 'Track clarity and structure over every attempt.' },
    { icon: FaChalkboardTeacher, title: 'Technical Assessment', desc: 'Depth-checked answers, not just keyword matching.' },
  ]
  return (
    <section className="section section-alt" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="blob" style={{ width: 420, height: 420, background: 'var(--purple)', top: -120, right: -140, opacity: 0.25 }} />
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center', position: 'relative' }}>
        <Reveal>
          <span className="eyebrow"><FaMicrophone /> AI Mock Interviews</span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 38px)', marginTop: 16 }}>Practice out loud. Get scored instantly.</h2>
          <p style={{ marginTop: 16, fontSize: 16 }}>
            Our AI interviewer asks role-specific questions, listens to your answer, and grades it across five dimensions — the same way a real panel would.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 30 }}>
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ width: 40, height: 40, flexShrink: 0, borderRadius: 11, background: 'rgba(47,111,237,0.1)', color: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <f.icon />
                </span>
                <div>
                  <div style={{ fontWeight: 600 }}>{f.title}</div>
                  <div style={{ fontSize: 14, color: 'var(--muted)' }}>{f.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Link to="/mock-interview" className="btn btn-primary" style={{ marginTop: 30 }}>
            <FaPlay size={12} /> Try a Mock Interview
          </Link>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="glass-card" style={{ padding: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
            <ConfidenceRing value={90} size={190} stroke={14} sublabel="Overall Score" />
            <div className="grid grid-3" style={{ width: '100%', gap: 14 }}>
              {[['Clarity', 88], ['Confidence', 92], ['Structure', 84]].map(([l, v]) => (
                <div key={l} className="glass-card-solid" style={{ padding: 14, textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 20 }} className="gradient-text">{v}%</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`@media (max-width: 900px) { .section-alt .container { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  )
}

function WhyChoose() {
  const items = [
    { icon: FaBrain, title: 'AI Recommendations', desc: 'Question sets that adapt to your weak spots automatically.' },
    { icon: FaRoute, title: 'Personalized Learning', desc: 'A path built around your role, stack and timeline.' },
    { icon: FaBuilding, title: 'Company Specific Questions', desc: 'Tagged sets from Google, Amazon, TCS and 500+ more.' },
    { icon: FaMicrophone, title: 'Mock Interviews', desc: 'Unlimited AI-led practice sessions with instant scoring.' },
    { icon: FaChartLine, title: 'Progress Tracking', desc: 'Dashboards that show exactly where you\'re improving.' },
    { icon: FaFileAlt, title: 'Resume Guidance', desc: 'ATS-friendly templates and reviewer-style feedback.' },
  ]
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Why InterviewPrep AI" title="Everything you need, in one focused platform" />
        <div className="grid grid-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06}>
              <motion.div whileHover={{ y: -6 }} className="glass-card-solid" style={{ padding: 28, height: '100%' }}>
                <span style={{
                  width: 48, height: 48, borderRadius: 13, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'var(--gradient-primary)', color: '#fff', fontSize: 20,
                }}><it.icon /></span>
                <h3 style={{ fontSize: 17.5, marginBottom: 8 }}>{it.title}</h3>
                <p style={{ fontSize: 14.5 }}>{it.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Roadmaps() {
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHead eyebrow="Learning roadmaps" title="Structured paths, not random playlists" desc="Pick a role and follow a levelled, time-boxed roadmap end to end." />
        <div className="grid grid-3">
          {roadmaps.map((r, i) => <RoadmapCard key={r.title} item={r} index={i} />)}
        </div>
      </div>
    </section>
  )
}

function SuccessStoriesCarousel() {
  const [index, setIndex] = useState(0)
  const visible = 3
  const t = testimonials

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % t.length), 4500)
    return () => clearInterval(id)
  }, [t.length])

  const items = Array.from({ length: visible }, (_, i) => t[(index + i) % t.length])

  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Success stories" title="They walked in ready. Then they got the offer." />
        <div className="grid grid-3 testimonial-grid">
          {items.map((s, i) => (
            <motion.div
              key={s.name + index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card-solid"
              style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}
            >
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
            </motion.div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
          {t.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              style={{
                width: i === index ? 22 : 8, height: 8, borderRadius: 4,
                background: i === index ? 'var(--blue)' : 'rgba(47,111,237,0.2)', transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
        <Reveal style={{ textAlign: 'center', marginTop: 24 }}>
          <Link to="/success-stories" className="btn btn-outline">View All Success Stories <FaArrowRight size={12} /></Link>
        </Reveal>
      </div>
      <style>{`@media (max-width: 900px) { .testimonial-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  )
}

function ResourcesSection() {
  const icons = [FaChalkboardTeacher, FaFileAlt, FaRoute, FaBrain, FaCommentDots, FaBuilding]
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHead eyebrow="Resources" title="Guides that go beyond the question bank" />
        <div className="grid grid-3">
          {resources.map((r, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={r.title} delay={i * 0.06}>
                <motion.div whileHover={{ y: -6 }} className="glass-card-solid" style={{ padding: 28, height: '100%' }}>
                  <span style={{ width: 46, height: 46, borderRadius: 13, background: 'rgba(139,92,246,0.12)', color: 'var(--purple-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, fontSize: 19 }}>
                    <Icon />
                  </span>
                  <h3 style={{ fontSize: 17, marginBottom: 8 }}>{r.title}</h3>
                  <p style={{ fontSize: 14.5 }}>{r.desc}</p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function BlogSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="From the blog" title="Latest articles & interview guides" />
        <div className="grid grid-3">
          {blogs.map((b, i) => <BlogCard key={b.title} post={b} index={i} />)}
        </div>
        <Reveal style={{ textAlign: 'center', marginTop: 40 }}>
          <Link to="/blog" className="btn btn-outline">Read More Articles <FaArrowRight size={12} /></Link>
        </Reveal>
      </div>
    </section>
  )
}

function FAQSection() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section-alt">
      <div className="container" style={{ maxWidth: 760 }}>
        <SectionHead eyebrow="FAQ" title="Questions, answered" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {faqs.slice(0, 5).map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05} className="glass-card-solid" style={{ padding: '20px 24px', cursor: 'pointer' }} onClick={() => setOpen(open === i ? -1 : i)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
                {f.q}
                <span style={{ transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.25s', fontSize: 20, color: 'var(--blue)' }}>+</span>
              </div>
              {open === i && <p style={{ marginTop: 12, fontSize: 14.5 }}>{f.a}</p>}
            </Reveal>
          ))}
        </div>
        <Reveal style={{ textAlign: 'center', marginTop: 32 }}>
          <Link to="/faq" className="btn btn-outline">View All FAQs <FaArrowRight size={12} /></Link>
        </Reveal>
      </div>
    </section>
  )
}
