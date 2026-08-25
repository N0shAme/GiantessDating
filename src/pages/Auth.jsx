import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const roles = [
  { id: 'Giantess', emoji: '👑', label: 'Giantess', desc: 'I am the giant one' },
  { id: 'Tiny', emoji: '🫦', label: 'Tiny', desc: 'I am the small one' },
  { id: 'Switch', emoji: '😈', label: 'Switch', desc: 'I enjoy both sides' },
]

const inputStyle = {
  width: '100%', background: '#fdf4f8', border: '1px solid #e8b0cc',
  borderRadius: '0.5rem', padding: '0.75rem 1rem', color: '#1a0d16',
  fontSize: '0.95rem', outline: 'none',
}

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [role, setRole] = useState(null)
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({ username: '', email: '', password: '', dob: '' })
  const navigate = useNavigate()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true); setError(null)
    const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password })
    if (error) { setError(error.message); setLoading(false) }
    else navigate('/browse')
  }

  async function handleRegister(e) {
    e.preventDefault()
    setLoading(true); setError(null)

    const dob = new Date(form.dob)
    const age = Math.floor((Date.now() - dob) / (365.25 * 24 * 60 * 60 * 1000))
    if (age < 18) { setError('You must be 18 or older to join.'); setLoading(false); return }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { username: form.username, role, age } },
    })
    if (signUpError) { setError(signUpError.message); setLoading(false); return }
    if (!data.session) { setError('Please check your email to confirm your account, then log in.'); setLoading(false); return }

    const { error: profileError } = await supabase.from('profiles').insert({
      id: data.user.id,
      username: form.username,
      role,
      age,
    })
    if (profileError) { setError(profileError.message); setLoading(false); return }

    navigate('/dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem 1.5rem' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ec4899', textDecoration: 'none', fontWeight: '800', fontSize: '1.3rem', marginBottom: '2.5rem' }}>
        👑 GiantessDating
      </Link>

      <div style={{ width: '100%', maxWidth: '420px', background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1.25rem', padding: '2rem' }}>
        <div style={{ display: 'flex', background: '#fdf4f8', borderRadius: '0.5rem', padding: '4px', marginBottom: '1.75rem' }}>
          {['login', 'register'].map(m => (
            <button key={m} onClick={() => { setMode(m); setStep(1); setRole(null); setError(null) }}
              style={{ flex: 1, padding: '0.6rem', borderRadius: '0.35rem', border: 'none', cursor: 'pointer', background: mode === m ? 'linear-gradient(135deg, #ec4899, #be185d)' : 'transparent', color: mode === m ? 'white' : '#7a4060', fontWeight: '600', fontSize: '0.9rem', transition: 'all 0.2s' }}>
              {m === 'login' ? 'Log In' : 'Register'}
            </button>
          ))}
        </div>

        {error && (
          <div style={{ background: '#fff0f3', border: '1px solid #f0c4d8', borderRadius: '0.5rem', padding: '0.75rem 1rem', marginBottom: '1rem', color: '#be185d', fontSize: '0.85rem', fontWeight: '600' }}>
            {error}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Email</label>
              <input type="email" required placeholder="you@example.com" value={form.email} onChange={set('email')} style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Password</label>
              <input type="password" required placeholder="••••••••" value={form.password} onChange={set('password')} style={inputStyle} />
            </div>
            <button type="submit" disabled={loading}
              style={{ width: '100%', background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.85rem', fontWeight: '700', fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>
        ) : (
          <>
            {step === 1 && (
              <div>
                <h2 style={{ fontWeight: '800', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Choose your role</h2>
                <p style={{ color: '#7a4060', fontSize: '0.85rem', marginBottom: '1.5rem' }}>You can always change this later.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  {roles.map(r => (
                    <button key={r.id} onClick={() => setRole(r.id)}
                      style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.75rem', border: `2px solid ${role === r.id ? '#ec4899' : '#e8b0cc'}`, background: role === r.id ? 'rgba(236,72,153,0.1)' : 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                      <span style={{ fontSize: '1.75rem' }}>{r.emoji}</span>
                      <div>
                        <p style={{ fontWeight: '700', color: '#1a0d16', fontSize: '0.95rem' }}>{r.label}</p>
                        <p style={{ color: '#7a4060', fontSize: '0.8rem' }}>{r.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <button onClick={() => role && setStep(2)} disabled={!role}
                  style={{ width: '100%', background: role ? 'linear-gradient(135deg, #ec4899, #be185d)' : '#e8b0cc', color: role ? 'white' : '#6b2d4a', border: 'none', borderRadius: '0.5rem', padding: '0.85rem', fontWeight: '700', fontSize: '1rem', cursor: role ? 'pointer' : 'not-allowed', transition: 'all 0.2s' }}>
                  Continue →
                </button>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <button type="button" onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#7a4060', cursor: 'pointer', fontSize: '1.2rem' }}>←</button>
                  <h2 style={{ fontWeight: '800', fontSize: '1.1rem' }}>Create your account</h2>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Username</label>
                  <input type="text" required placeholder="Your display name" value={form.username} onChange={set('username')} style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Email</label>
                  <input type="email" required placeholder="you@example.com" value={form.email} onChange={set('email')} style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Password</label>
                  <input type="password" required placeholder="••••••••" value={form.password} onChange={set('password')} style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Date of Birth</label>
                  <input type="date" required value={form.dob} onChange={set('dob')} style={{ ...inputStyle, colorScheme: 'light' }} />
                </div>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
                  <input type="checkbox" required style={{ marginTop: '3px', accentColor: '#ec4899' }} />
                  <span style={{ color: '#7a4060', fontSize: '0.8rem', lineHeight: '1.5' }}>
                    I confirm I am 18+ and agree to the <Link to="/terms" style={{ color: '#ec4899' }}>Terms</Link> and <Link to="/privacy" style={{ color: '#ec4899' }}>Privacy Policy</Link>. Fantasy-only platform.
                  </span>
                </label>
                <button type="submit" disabled={loading}
                  style={{ width: '100%', background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.85rem', fontWeight: '700', fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Creating account...' : 'Create Free Account'}
                </button>
              </form>
            )}
          </>
        )}

        <p style={{ textAlign: 'center', color: '#6b2d4a', fontSize: '0.75rem', marginTop: '1.5rem' }}>
          🔒 18+ only · Fantasy community · Your data is protected
        </p>
      </div>
    </div>
  )
}
