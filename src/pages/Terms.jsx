import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Terms() {
  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8' }}>
      <Navbar />
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '6rem 1.5rem 4rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Terms of Use</h1>
        <p style={{ color: '#7a4060', marginBottom: '3rem' }}>Last updated: August 2026</p>
        {[
          { title: '1. Eligibility', body: 'You must be 18 years of age or older to use GiantessDating. By registering, you confirm that you meet this requirement. We reserve the right to terminate accounts that violate this rule.' },
          { title: '2. Fantasy-Only Platform', body: 'All content and interactions on GiantessDating are strictly fantasy and roleplay in nature. No real-world harm of any kind is endorsed, encouraged, or permitted. All scenarios must remain fictional and consensual.' },
          { title: '3. Consent & Community Standards', body: 'Every interaction must be based on mutual, enthusiastic consent. Harassment, unsolicited explicit content, coercion, or any form of boundary violation will result in immediate and permanent account termination.' },
          { title: '4. Prohibited Content', body: 'You may not post real-world violence, non-consensual content, content involving minors, hate speech, or anything illegal under applicable law. Violation results in permanent ban and potential reporting to authorities.' },
          { title: '5. Account Responsibility', body: 'You are responsible for maintaining the security of your account credentials and for all activity under your account. You agree not to share, sell, or transfer your account.' },
          { title: '6. Content Ownership', body: 'You retain ownership of content you post. By posting, you grant GiantessDating a non-exclusive license to display it on the platform. You may delete your content at any time.' },
          { title: '7. Modifications', body: 'We reserve the right to modify these Terms at any time. Continued use of the platform after changes constitutes acceptance of the new Terms.' },
        ].map(s => (
          <div key={s.title} style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.5rem', color: '#be185d' }}>{s.title}</h2>
            <p style={{ color: '#7a4060', lineHeight: '1.75', fontSize: '0.9rem' }}>{s.body}</p>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  )
}
