import { Reveal, SectionHead, CategoryCard } from '../components/Shared.jsx'
import { categories } from '../data/categories.js'

export default function Categories() {
  const total = categories.reduce((sum, c) => sum + c.count, 0)
  return (
    <div className="page-shell">
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SectionHead
            eyebrow="Categories"
            title="Every interview topic, organized"
            desc={`${total.toLocaleString()}+ questions across ${categories.length} categories — pick one and start practicing.`}
          />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-4">
            {categories.map((c, i) => <CategoryCard key={c.slug} category={c} index={i} />)}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <Reveal className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
            <h2 style={{ fontSize: 26, marginBottom: 12 }}>Not sure where to start?</h2>
            <p style={{ maxWidth: 480, margin: '0 auto' }}>
              Take a 2-minute skill check and we'll recommend the right category and roadmap for your target role.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
