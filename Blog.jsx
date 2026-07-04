import { Reveal, SectionHead, BlogCard } from '../components/Shared.jsx'
import { blogs } from '../data/misc.js'

export default function Blog() {
  return (
    <div className="page-shell">
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SectionHead eyebrow="Blog" title="Interview guides & placement stories" desc="Practical, no-fluff articles written from real interview loops." />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-3">
            {blogs.map((b, i) => <BlogCard key={b.title} post={b} index={i} />)}
          </div>
        </div>
      </section>
    </div>
  )
}
