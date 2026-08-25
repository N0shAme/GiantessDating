import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#f5e0ea', borderTop: '1px solid #e8b0cc', padding: '2.5rem 1.5rem' }}>
      <div style={{ maxWidth: '1152px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.25rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ec4899', textDecoration: 'none', fontWeight: '700', fontSize: '1.1rem' }}>
          <span>👑</span> GiantessDating
        </Link>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.85rem' }}>
          <Link to="/privacy" style={{ color: '#7a4060', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#ec4899'} onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>Privacy Policy</Link>
          <Link to="/terms" style={{ color: '#7a4060', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#ec4899'} onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>Terms of Use</Link>
          <Link to="/safety" style={{ color: '#7a4060', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#ec4899'} onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>Safety</Link>
          <Link to="/contact" style={{ color: '#7a4060', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#ec4899'} onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>Contact</Link>
          <Link to="/auth" style={{ color: '#7a4060', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#ec4899'} onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>Login</Link>
          <Link to="/auth" style={{ color: '#7a4060', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#ec4899'} onMouseLeave={e => e.currentTarget.style.color = '#7a4060'}>Register</Link>
        </div>
        <p style={{ color: '#6b2d4a', fontSize: '0.8rem' }}>Made with 💜 for the community</p>
      </div>
    </footer>
  )
}
