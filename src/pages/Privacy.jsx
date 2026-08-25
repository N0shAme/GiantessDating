import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Privacy() {
  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8' }}>
      <Navbar />
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '6rem 1.5rem 4rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Privacy Policy</h1>
        <p style={{ color: '#7a4060', marginBottom: '3rem' }}>Last updated: August 2026</p>
        {[
          { title: '1. Information We Collect', body: 'We collect information you provide during registration (username, email, age, role preferences) and usage data such as interactions with profiles. We do not collect real names or government IDs.' },
          { title: '2. How We Use Your Information', body: 'Your information is used solely to operate the platform — matching profiles, enabling messaging, and improving the service. We never sell your data to third parties.' },
          { title: '3. Anonymity', body: 'You may use a pseudonym. Your real identity is never required or displayed publicly. You control what information appears on your public profile.' },
          { title: '4. Data Security', body: 'We use industry-standard encryption to protect your data in transit and at rest. Access to user data is strictly limited to authorized personnel.' },
          { title: '5. Cookies', body: 'We use essential cookies to maintain your session and preferences. No advertising or tracking cookies are used.' },
          { title: '6. Your Rights', body: 'You may request deletion of your account and all associated data at any time by contacting us. We will process your request within 30 days.' },
          { title: '7. 18+ Policy', body: 'This platform is strictly for adults 18 and over. We take age verification seriously. Accounts found to belong to minors will be immediately terminated.' },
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
