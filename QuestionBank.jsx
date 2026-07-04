import { useMemo, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { Reveal, SectionHead, QuestionCard } from '../components/Shared.jsx'
import { questions } from '../data/questions.js'
import { categories } from '../data/categories.js'

export default function QuestionBank() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')

  const filtered = useMemo(() => {
    return questions.filter(q => {
      const matchesSearch = (q.preview + q.company + q.role).toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || q.category === category
      const matchesDifficulty = difficulty === 'All' || q.difficulty === difficulty
      return matchesSearch && matchesCategory && matchesDifficulty
    })
  }, [search, category, difficulty])

  return (
    <div className="page-shell">
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SectionHead eyebrow="Question Bank" title="10,000+ interview questions, filtered your way" desc="Search by keyword, or filter by category and difficulty to build a focused practice set." />

          <Reveal className="glass-card" style={{ padding: 22, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: '1 1 260px', display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.7)', border: '1.5px solid var(--line)', borderRadius: 12, padding: '12px 16px' }}>
              <FaSearch color="var(--muted-2)" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search questions, companies or roles..."
                style={{ border: 'none', outline: 'none', background: 'transparent', flex: 1, fontSize: 15 }}
              />
            </div>
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '12px 16px', borderRadius: 12, border: '1.5px solid var(--line)', background: 'rgba(255,255,255,0.7)' }}>
              <option>All</option>
              {[...new Set(questions.map(q => q.category))].map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)} style={{ padding: '12px 16px', borderRadius: 12, border: '1.5px solid var(--line)', background: 'rgba(255,255,255,0.7)' }}>
              <option>All</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {filtered.length === 0 ? (
            <Reveal style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
              No questions match those filters yet — try a different keyword or category.
            </Reveal>
          ) : (
            <div className="grid grid-3">
              {filtered.map((q, i) => <QuestionCard key={q.id} q={q} index={i} />)}
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Browse by category" title="Or jump straight into a topic" />
          <div className="grid grid-4">
            {categories.map(c => (
              <button
                key={c.slug}
                onClick={() => setCategory(c.name)}
                className="glass-card-solid"
                style={{ padding: 20, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12 }}
              >
                <span style={{ width: 40, height: 40, borderRadius: 10, background: `${c.color}18`, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <c.icon />
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{c.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{c.count.toLocaleString()} questions</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
