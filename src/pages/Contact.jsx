import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8' }}>
      <Navbar />
      <div style={{ maxWidth: '540px', margin: '0 auto', padding: '6rem 1.5rem 4rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Contact Us</h1>
        <p style={{ color: '#7a4060', marginBottom: '2.5rem' }}>Have a question, report, or feedback? We'd love to hear from you.</p>

        {sent ? (
          <div style={{ background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.3)', borderRadius: '1rem', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>💜</div>
            <h2 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>Message sent!</h2>
            <p style={{ color: '#7a4060' }}>We'll get back to you within 48 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1.25rem', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: 'Your Name', type: 'text', placeholder: 'Display name or alias' },
              { label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map(f => (
              <div key={f.label}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>{f.label}</label>
                <input type={f.type} required placeholder={f.placeholder}
                  style={{ width: '100%', background: '#fdf4f8', border: '1px solid #e8b0cc', borderRadius: '0.5rem', padding: '0.75rem 1rem', color: '#1a0d16', fontSize: '0.9rem', outline: 'none' }} />
              </div>
            ))}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Subject</label>
              <select required style={{ width: '100%', background: '#fdf4f8', border: '1px solid #e8b0cc', borderRadius: '0.5rem', padding: '0.75rem 1rem', color: '#1a0d16', fontSize: '0.9rem', outline: 'none' }}>
                <option value="">Select a subject</option>
                <option>General question</option>
                <option>Report a user</option>
                <option>Technical issue</option>
                <option>Account help</option>
                <option>Feedback / Suggestion</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#7a4060', marginBottom: '0.4rem' }}>Message</label>
              <textarea required rows={5} placeholder="Describe your question or issue..."
                style={{ width: '100%', background: '#fdf4f8', border: '1px solid #e8b0cc', borderRadius: '0.5rem', padding: '0.75rem 1rem', color: '#1a0d16', fontSize: '0.9rem', resize: 'vertical', outline: 'none', lineHeight: '1.6' }} />
            </div>
            <button type="submit" style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.85rem', fontWeight: '700', fontSize: '1rem', cursor: 'pointer' }}>
              Send Message
            </button>
          </form>
        )}
      </div>
      <Footer />
    </div>
  )
}
