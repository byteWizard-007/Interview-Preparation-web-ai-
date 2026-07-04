import { Link } from 'react-router-dom'
import { FaGoogle, FaGithub } from 'react-icons/fa'
import { Reveal } from '../components/Shared.jsx'
import ConfidenceRing from '../components/ConfidenceRing.jsx'

export default function Login() {
  return (
    <div className="page-shell auth-shell">
      <div className="blob" style={{ width: 400, height: 400, background: 'var(--sky)', top: -100, right: -120 }} />
      <div className="blob" style={{ width: 340, height: 340, background: 'var(--purple)', bottom: -120, left: -100 }} />
      <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '60px 24px', position: 'relative' }}>
        <Reveal className="glass-card" style={{ padding: 44, width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <ConfidenceRing value={92} size={64} stroke={6} label="" sublabel="" animateIn={false} />
            <h2 style={{ marginTop: 14 }}>Welcome back</h2>
            <p style={{ marginTop: 6, fontSize: 14.5 }}>Log in to continue your prep streak.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label>Email</label>
              <input required type="email" placeholder="you@example.com" />
            </div>
            <div className="field">
              <label>Password</label>
              <input required type="password" placeholder="••••••••" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 20 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" style={{ color: 'var(--blue)', fontWeight: 600 }}>Forgot password?</a>
            </div>
            <button className="btn btn-primary btn-block" type="submit">Log In</button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0', color: 'var(--muted-2)', fontSize: 13 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }} /> or continue with <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-ghost btn-block"><FaGoogle /> Google</button>
            <button className="btn btn-ghost btn-block"><FaGithub /> GitHub</button>
          </div>

          <p style={{ textAlign: 'center', marginTop: 26, fontSize: 14 }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--blue)', fontWeight: 600 }}>Create one</Link>
          </p>
        </Reveal>
      </div>
    </div>
  )
}
