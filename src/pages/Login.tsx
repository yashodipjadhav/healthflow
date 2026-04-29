// src/pages/Login.tsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [demoLoading, setDemoLoading] = useState(false)
  const { login, demoLogin, user, error } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) navigate('/dashboard')
  }, [user, navigate])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch {
      /* error shown via context */
    } finally {
      setLoading(false)
    }
  }

  const handleDemo = async () => {
    setDemoLoading(true)
    try {
      await demoLogin()
      navigate('/dashboard')
    } catch {
      /* handled */
    } finally {
      setDemoLoading(false)
    }
  }

  return (
    <div style={styles.root}>
      {/* Background grid */}
      <div style={styles.grid} aria-hidden="true" />
      {/* Glow orbs */}
      <div style={{...styles.orb, top: '-20%', left: '-10%', background: 'radial-gradient(circle, rgba(59,158,255,0.12) 0%, transparent 70%)'}} />
      <div style={{...styles.orb, bottom: '-20%', right: '-10%', background: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)'}} />

      <div style={styles.container} className="animate-in">
        {/* Logo mark */}
        <div style={styles.logoWrap}>
          <div style={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="rgba(59,158,255,0.15)" />
              <path d="M8 14h4v-6h4v6h4M14 8v12" stroke="#3b9eff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={styles.logoText}>HealthFlow</span>
        </div>

        <h1 style={styles.heading}>
          Clinical Intelligence<br />
          <em style={{color: 'var(--accent)', fontStyle: 'normal'}}>Platform</em>
        </h1>
        <p style={styles.subheading}>Secure access for authorized medical personnel only</p>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="doctor@hospital.com"
              style={styles.input}
              required
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••••••"
              style={styles.input}
              required
            />
          </div>

          {error && (
            <div style={styles.errorBox}>
              <span>⚠</span> {error}
            </div>
          )}

          <button type="submit" style={{...styles.btn, ...styles.btnPrimary}} disabled={loading}>
            {loading ? <span style={styles.spinner} /> : 'Sign In'}
          </button>
        </form>

        <div style={styles.divider}>
          <span style={styles.dividerLine} />
          <span style={styles.dividerText}>or</span>
          <span style={styles.dividerLine} />
        </div>

        <button onClick={handleDemo} style={{...styles.btn, ...styles.btnGhost}} disabled={demoLoading}>
          {demoLoading ? <span style={styles.spinner} /> : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13 12H3"/>
              </svg>
              Continue with Demo Account
            </>
          )}
        </button>

        <p style={styles.footer}>
          Protected by Firebase Authentication 
        </p>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    background: 'var(--bg-base)',
    padding: '24px',
  },
  grid: {
    position: 'absolute', inset: 0,
    backgroundImage: `linear-gradient(rgba(59,158,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,158,255,0.03) 1px, transparent 1px)`,
    backgroundSize: '60px 60px',
    pointerEvents: 'none',
  },
  orb: {
    position: 'absolute', width: '600px', height: '600px',
    borderRadius: '50%', pointerEvents: 'none',
  },
  container: {
    position: 'relative', zIndex: 1,
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '48px 44px',
    width: '100%', maxWidth: '420px',
    boxShadow: '0 0 0 1px rgba(59,158,255,0.08), var(--shadow-lg)',
  },
  logoWrap: {
    display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px',
  },
  logoIcon: { flexShrink: 0 },
  logoText: {
    fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 400, letterSpacing: '-0.01em',
  },
  heading: {
    fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 400,
    lineHeight: 1.2, marginBottom: '10px', letterSpacing: '-0.02em',
  },
  subheading: {
    fontSize: '13px', color: 'var(--text-muted)', marginBottom: '36px', lineHeight: 1.5,
  },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '7px' },
  label: { fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  input: {
    background: 'var(--bg-elevated)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', padding: '11px 14px',
    color: 'var(--text-primary)', fontSize: '14px',
    outline: 'none', transition: 'border-color 0.2s',
    width: '100%',
  },
  errorBox: {
    background: 'var(--danger-dim)', border: '1px solid rgba(248,113,113,0.25)',
    borderRadius: 'var(--radius-sm)', padding: '10px 14px',
    fontSize: '13px', color: 'var(--danger)',
    display: 'flex', alignItems: 'center', gap: '8px',
  },
  btn: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
    padding: '12px 20px', borderRadius: 'var(--radius-sm)',
    fontSize: '14px', fontWeight: 500, border: 'none',
    cursor: 'pointer', transition: 'all 0.2s', width: '100%',
    fontFamily: 'var(--font-body)',
  },
  btnPrimary: {
    background: 'var(--accent)', color: '#fff',
    boxShadow: '0 0 24px rgba(59,158,255,0.3)',
  },
  btnGhost: {
    background: 'transparent', color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
  },
  divider: {
    display: 'flex', alignItems: 'center', gap: '12px',
    margin: '20px 0',
  },
  dividerLine: { flex: 1, height: '1px', background: 'var(--border)' },
  dividerText: { fontSize: '12px', color: 'var(--text-muted)' },
  spinner: {
    display: 'inline-block', width: '16px', height: '16px',
    border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#fff',
    borderRadius: '50%', animation: 'spin 0.7s linear infinite',
  },
  footer: {
    fontSize: '11px', color: 'var(--text-muted)',
    textAlign: 'center', marginTop: '24px',
  }
}
