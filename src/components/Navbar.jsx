import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'
import { supabase } from '../lib/supabase'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isHome = location.pathname === '/'

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/')
    setMenuOpen(false)
  }

  const navLinks = user
    ? [
        { to: '/browse', label: '🔍 Search' },
        { to: '/messages', label: '💬 Messages' },
        { to: '/community', label: '🌐 Community' },
        { to: '/notifications', label: '🔔 Notifications' },
      ]
    : [
        { to: '/#features', label: 'Features' },
        { to: '/safety', label: 'Safety' },
        { to: '/#community', label: 'Community' },
      ]

  return (
    <nav className="gd-navbar" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '1rem 1.5rem',
      background: isHome ? 'transparent' : 'rgba(253,244,248,0.97)',
      backdropFilter: 'blur(12px)',
      borderBottom: isHome ? 'none' : '1px solid #e8b0cc',
    }}>

      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ec4899', textDecoration: 'none', fontWeight: '800', fontSize: '1.2rem' }}>
        <span style={{ fontSize: '1.4rem' }}>👑</span>
        <span>GiantessDating</span>
      </Link>

      {/* Desktop links */}
      <div className="gd-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        {navLinks.map(l => l.to.includes('#') ? (
          <a key={l.label} href={l.to}
            style={{ color: '#7a4060', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ec4899'}
            onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>
            {l.label}
          </a>
        ) : (
          <Link key={l.label} to={l.to}
            style={{ color: '#7a4060', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ec4899'}
            onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>
            {l.label}
          </Link>
        ))}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {user ? (
          <div className="gd-nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link to="/dashboard"
              style={{ color: '#7a4060', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600' }}>
              My Profile
            </Link>
            <button onClick={handleLogout}
              style={{ background: 'transparent', border: '1.5px solid #e8b0cc', color: '#be185d', borderRadius: '9999px', padding: '0.45rem 1rem', fontSize: '0.875rem', fontWeight: '700', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Sign Out
            </button>
          </div>
        ) : (
          <div className="gd-nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link to="/auth"
              style={{ color: '#7a4060', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600', padding: '0.45rem 0.75rem' }}>
              Log In
            </Link>
            <Link to="/auth"
              style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', textDecoration: 'none', padding: '0.5rem 1.25rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: '700', whiteSpace: 'nowrap' }}>
              Join Free
            </Link>
          </div>
        )}

        {/* Hamburger */}
        <button className="gd-hamburger" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#1a0d16', display: 'none', lineHeight: 1 }}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="gd-mobile-menu" style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#ffffff', borderBottom: '1px solid #e8b0cc', padding: '0.5rem 1.5rem 1rem', boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
          {navLinks.map(l => l.to.includes('#') ? (
            <a key={l.label} href={l.to}
              style={{ display: 'block', color: '#1a0d16', textDecoration: 'none', padding: '0.875rem 0', borderBottom: '1px solid #fce8f1', fontWeight: '600', fontSize: '0.95rem' }}
              onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ) : (
            <Link key={l.label} to={l.to}
              style={{ display: 'block', color: '#1a0d16', textDecoration: 'none', padding: '0.875rem 0', borderBottom: '1px solid #fce8f1', fontWeight: '600', fontSize: '0.95rem' }}
              onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link to="/dashboard"
                style={{ display: 'block', color: '#7a4060', textDecoration: 'none', padding: '0.875rem 0', borderBottom: '1px solid #fce8f1', fontWeight: '600' }}
                onClick={() => setMenuOpen(false)}>
                My Profile
              </Link>
              <button onClick={handleLogout}
                style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', color: '#be185d', padding: '0.875rem 0', cursor: 'pointer', fontWeight: '700', fontSize: '0.95rem' }}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/auth"
                style={{ display: 'block', color: '#7a4060', textDecoration: 'none', padding: '0.875rem 0', borderBottom: '1px solid #fce8f1', fontWeight: '600' }}
                onClick={() => setMenuOpen(false)}>
                Log In
              </Link>
              <Link to="/auth"
                style={{ display: 'block', marginTop: '0.75rem', background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', textDecoration: 'none', padding: '0.75rem 1.25rem', borderRadius: '9999px', fontWeight: '700', textAlign: 'center' }}
                onClick={() => setMenuOpen(false)}>
                Join Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
