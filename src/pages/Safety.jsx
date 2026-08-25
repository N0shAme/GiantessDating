import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const principles = [
  {
    emoji: '🔒',
    title: 'Consent Above All',
    body: 'Every interaction on GiantessDating is built on explicit, enthusiastic consent. No means no — always, immediately, without question. We operate a strict zero-tolerance policy: any violation of consent results in a permanent ban.',
  },
  {
    emoji: '🎭',
    title: 'Fantasy Stays Fantasy',
    body: 'This is a roleplay and fantasy community. All size scenarios — vore, crush, stomp, unaware — exist strictly within the realm of fiction, art, and consensual adult imagination. Real-world harm of any kind is never acceptable and will be reported to authorities.',
  },
  {
    emoji: '🔞',
    title: 'Adults Only, Strictly Enforced',
    body: 'GiantessDating is exclusively for adults 18 and over. Any account suspected of belonging to a minor is immediately suspended and reported. Age verification is enforced at registration.',
  },
  {
    emoji: '🛡️',
    title: 'Your Data is Protected',
    body: 'We use end-to-end encryption for messages and never sell your personal data. You control your visibility — browse anonymously, limit who can message you, and delete your account at any time.',
  },
  {
    emoji: '🚨',
    title: 'Report & Block',
    body: 'See something wrong? Every profile and message has a one-click report button. Our moderation team reviews all reports within 24 hours. Block anyone instantly — they will never be able to contact you again.',
  },
  {
    emoji: '💬',
    title: 'Safe Communication',
    body: 'Communicate at your own pace. You choose who can message you, when to respond, and how much to share. Never feel pressured — your comfort is the priority. Harassment of any kind is a bannable offense.',
  },
]

export default function Safety() {
  return (
    <div style={{ background: '#fdf4f8', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '7rem 2rem 5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ display: 'inline-block', background: 'rgba(236,72,153,0.12)', border: '1px solid rgba(236,72,153,0.35)', borderRadius: '9999px', padding: '0.4rem 1.1rem', fontSize: '0.8rem', color: '#be185d', marginBottom: '1.25rem', letterSpacing: '0.06em', fontWeight: '700' }}>
            🔒 Our Commitment
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '900', color: '#1a0d16', marginBottom: '1rem' }}>
            Consent Above All
          </h1>
          <p style={{ color: '#6b2d4a', fontSize: '1rem', lineHeight: '1.8', maxWidth: '580px', margin: '0 auto', fontWeight: '500' }}>
            GiantessDating is a kink-positive space — which means consent, safety, and respect are non-negotiable. This is a place to explore fantasy freely, and that freedom only exists because everyone here plays by the same rules.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem', marginBottom: '4rem' }}>
          {principles.map(p => (
            <div key={p.title} style={{ background: '#ffffff', border: '1px solid #f0c4d8', borderRadius: '1rem', padding: '1.75rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{p.emoji}</div>
              <h2 style={{ fontWeight: '800', fontSize: '1.05rem', color: '#1a0d16', marginBottom: '0.5rem' }}>{p.title}</h2>
              <p style={{ color: '#7a4060', fontSize: '0.875rem', lineHeight: '1.75', fontWeight: '500' }}>{p.body}</p>
            </div>
          ))}
        </div>

        <div style={{ background: 'linear-gradient(135deg, #fff0f6, #fce8f1)', border: '1px solid #f0c4d8', borderRadius: '1.25rem', padding: '2.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚨</div>
          <h2 style={{ fontWeight: '900', fontSize: '1.4rem', color: '#1a0d16', marginBottom: '0.75rem' }}>Need to report something?</h2>
          <p style={{ color: '#6b2d4a', fontSize: '0.9rem', lineHeight: '1.7', marginBottom: '1.5rem', fontWeight: '500' }}>
            Our safety team is available 24/7. Use the in-app report button on any profile or message, or contact us directly.
          </p>
          <Link to="/contact"
            style={{ display: 'inline-block', background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', textDecoration: 'none', padding: '0.8rem 2rem', borderRadius: '9999px', fontWeight: '800', fontSize: '0.95rem', boxShadow: '0 4px 16px rgba(236,72,153,0.3)' }}>
            Contact Safety Team
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}
