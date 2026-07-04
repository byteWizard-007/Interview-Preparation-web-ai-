import { Link } from 'react-router-dom'
import { Reveal } from '../components/Shared.jsx'

export default function NotFound() {
  return (
    <div className="page-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <Reveal style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 80 }} className="gradient-text">404</h1>
        <p style={{ margin: '12px 0 24px', fontSize: 16 }}>This page hasn't been added to the question bank yet.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </Reveal>
    </div>
  )
}
