import { Link } from 'react-router-dom'
import { FaGoogle, FaGithub } from 'react-icons/fa'
import { Reveal } from '../components/Shared.jsx'
import ConfidenceRing from '../components/ConfidenceRing.jsx'

export default function Register() {
  return (
    <div className="page-shell auth-shell">
      <div className="blob" style={{ width: 400, height: 400, background: 'var(--purple)', top: -100, left: -120 }} />
      <div className="blob" style={{ width: 340, height: 340, background: 'var(--sky)', bottom: -120, right: -100 }} />
      <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '60px 24px', position: 'relative' }}>
        <Reveal className="glass-card" style={{ padding: 44, width: '100%', maxWidth: 440 }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <ConfidenceRing value={0} size={64} stroke={6} label="" sublabel="" animateIn={false} />
            <h2 style={{ marginTop: 14 }}>Create your account</h2>
            <p style={{ marginTop: 6, fontSize: 14.5 }}>Start with a free plan — no credit card needed.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label>Full Name</label>
              <input required placeholder="Your full name" />
            </div>
            <div className="field">
              <label>Email</label>
              <input required type="email" placeholder="you@example.com" />
            </div>
            <div className="field">
              <label>Password</label>
              <input required type="password" placeholder="Create a password" />
            </div>
            <div className="field">
              <label>I'm preparing as a</label>
              <select defaultValue="fresher">
                <option value="student">Student</option>
                <option value="fresher">Fresher</option>
                <option value="professional">Working Professional</option>
              </select>
            </div>
            <button className="btn btn-primary btn-block" type="submit">Create Account</button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0', color: 'var(--muted-2)', fontSize: 13 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }} /> or sign up with <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-ghost btn-block"><FaGoogle /> Google</button>
            <button className="btn btn-ghost btn-block"><FaGithub /> GitHub</button>
          </div>

          <p style={{ textAlign: 'center', marginTop: 26, fontSize: 14 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--blue)', fontWeight: 600 }}>Log in</Link>
          </p>
        </Reveal>
      </div>
    </div>
  )
}
