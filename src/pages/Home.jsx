import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const features = [
  { icon: '🔥', title: 'Smart Matchmaking', desc: 'Paired by kinks, scenarios, and chemistry — not just looks.' },
  { icon: '🫦', title: 'Explicit Preferences', desc: 'Stomp, crush, vore, pocket, shrink ray, unaware... every desire expressed freely.' },
  { icon: '💬', title: 'Giantess Chat & Community', desc: 'Live giantess community chat rooms — General, Roleplay, Art & Stories. Talk, connect, find your people.' },
  { icon: '🔒', title: 'Private & Discreet', desc: 'Anonymous, encrypted, and fully under your control.' },
  { icon: '🖼️', title: 'Locked Adult Galleries', desc: 'Share your hottest content — only unlocked for chosen matches.' },
  { icon: '😈', title: 'Power Dynamics', desc: 'Dominant Giantess or surrendering Tiny — find your perfect dynamic.' },
]

const steps = [
  { n: '01', title: 'Create your profile', desc: 'Choose your role — Giantess, Tiny or Switch. Set your kinks, preferred scenarios, and what you\'re looking for.' },
  { n: '02', title: 'Browse & connect', desc: 'Explore profiles filtered by role, scenario and vibe. Like, message, and ignite the spark.' },
  { n: '03', title: 'Live your fantasy', desc: 'Roleplay, exchange art, build stories — or simply find your real-life connection. Your rules.' },
]

const testimonials = [
  { quote: "I finally found someone who gets exactly what I want — being held, teased, and utterly dominated. This site changed everything.", name: 'LittleSparrow', role: '🫦 Tiny · Gentle & Submissive' },
  { quote: "As a giantess I struggled to find tinies who matched my energy. Here I have a full inbox and actual chemistry.", name: 'ToweringAria', role: '👑 Giantess · Dominant · Verified' },
  { quote: "The private galleries are incredible — I can share my art with matches who are just as passionate.", name: 'ColossaWren', role: '😈 Switch · Macro/Micro' },
  { quote: "Community is super welcoming. Met my partner here and we've been roleplaying together for months.", name: 'StormGiantess', role: '👑 Giantess · Experienced' },
]

const faqs = [
  {
    q: 'What exactly is GiantessDating?',
    a: 'GiantessDating is the premier giantess dating site and app for the macro/micro size fantasy community. Browse profiles, find your giantess match, and connect via private messages or our live giantess community chat rooms. Whether you\'re a towering Giantess, a submissive Tiny, or a Switch — this is your space. No judgment, no shame. Just size difference, power dynamics, and the shared passion for giantess & macro kink in all its forms.',
  },
  {
    q: 'Who is this site for?',
    a: 'Adults 18+ only (strictly enforced). GiantessDating is built for the entire size fantasy & giantess community: dominant Giantesses, eager Tinies, playful Switches, macro/micro art lovers, roleplay writers, gentle giantess fans, unaware giant scenario enthusiasts, vore aficionados, shrink-ray dreamers, and everyone who\'s ever typed "giantess" into a search bar at 2am. Humans, OCs, furries — all welcome.',
  },
  {
    q: 'What size scenarios can I explore?',
    a: 'All of them. Gentle hold, pocket carry, mouth play, soft vore, unaware giant, city stomp (fantasy), shrink ray, hand crush (fantasy), size shift, nurturing giantess, dominant macro, sleeping tiny — list your hard limits and soft limits clearly in your profile and let the right matches find you. Your kink is your kink.',
  },
  {
    q: 'Is everything here fantasy/roleplay only?',
    a: 'Yes. GiantessDating is a fantasy dating and community site. All size scenarios stay in the realm of roleplay, collaborative stories, macro art, or consensual kink discussion unless both users explicitly agree otherwise. Real-life harm is never okay. Consent violations = instant permanent ban.',
  },
  {
    q: 'How do I make a profile that actually gets matches?',
    a: 'Be specific! The best giantess dating profiles include: your role (Giantess / Tiny / Switch), preferred scenarios, hard limits & soft limits, whether you\'re after casual RP, serious dating, or long-term connection, and a few words about what makes your dynamic unique. The more detail, the better your macro/micro matches.',
  },
  {
    q: 'Does GiantessDating have a community chat?',
    a: 'Yes — GiantessDating has live giantess community chat rooms open to all members: General, Giantess Lounge, Tiny Corner, Roleplay, and Art & Stories. The giantess chat is free and real-time, so you can connect with the community instantly, find roleplay partners, share art, or just hang out with people who get it.',
  },
  {
    q: 'Is it free to join?',
    a: 'Joining, browsing profiles, and using the giantess community chat is 100% free. Premium unlocks unlimited messaging, private gallery access, profile boosts, and who-liked-you so you never miss a giantess match.',
  },
]

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
  }, [hash])

  return (
    <div style={{ background: '#fdf4f8', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero — centered single column */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '7rem 2rem 4rem', position: 'relative', overflow: 'hidden' }}>
        {/* Background panels */}
        <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', zIndex: 0 }}>
          {['/i1.png', '/i2.png', '/i3.png'].map((src, i) => (
            <div key={i} style={{ backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center top' }} />
          ))}
        </div>
        {/* Overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(253,244,248,0.7)', zIndex: 1 }} />
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <span style={{ display: 'inline-block', background: 'rgba(236,72,153,0.12)', border: '1px solid rgba(236,72,153,0.35)', borderRadius: '9999px', padding: '0.4rem 1.1rem', fontSize: '0.8rem', color: '#be185d', marginBottom: '2rem', letterSpacing: '0.06em', fontWeight: '700' }}>
          🔞 Adults Only · Kink-Positive · Consensual
        </span>
        <h1 style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: '900', lineHeight: '1.05', marginBottom: '1.5rem', color: '#1a0d16', maxWidth: '700px' }}>
          Giantess Dating Site —{' '}
          <span style={{ background: 'linear-gradient(135deg, #9d174d, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Where Size Fantasy</span>
          {' '}Meets Desire
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#6b2d4a', lineHeight: '1.8', marginBottom: '2.5rem', fontWeight: '500', maxWidth: '520px' }}>
          The <strong style={{ color: '#be185d' }}>giantess dating app</strong> built exclusively for the macro/micro community.
          Dominant Giantesses, eager Tinies, and daring Switches — find your <strong style={{ color: '#be185d' }}>giantess match</strong>, live your fantasy.
        </p>
        <div style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
          <Link to="/auth" style={{ background: 'linear-gradient(135deg, #ec4899, #9d174d)', color: 'white', textDecoration: 'none', padding: '0.9rem 2rem', borderRadius: '9999px', fontWeight: '800', fontSize: '1rem', boxShadow: '0 4px 20px rgba(236,72,153,0.3)' }}>
            Join Free 💋
          </Link>
          <Link to="/browse" style={{ background: 'white', border: '2px solid #f0c4d8', color: '#be185d', textDecoration: 'none', padding: '0.9rem 2rem', borderRadius: '9999px', fontWeight: '800', fontSize: '1rem' }}>
            Browse Profiles 👀
          </Link>
        </div>
        <p style={{ color: '#7a4060', fontSize: '0.83rem', fontWeight: '500', marginBottom: '3.5rem' }}>🔒 100% discreet · Encrypted messages · Anonymous browsing</p>

        {/* Role cards row */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '700px', width: '100%' }}>
          {[
            { emoji: '👑', role: 'Giantess', sub: 'Dominant · Powerful', color: '#9d174d', bg: '#fff0f5' },
            { emoji: '🫦', role: 'Tiny', sub: 'Submissive · Eager', color: '#be185d', bg: '#fff5f8' },
            { emoji: '😈', role: 'Switch', sub: 'Versatile · Both sides', color: '#ec4899', bg: '#fdf4f8' },
          ].map(r => (
            <Link key={r.role} to="/auth" style={{ textDecoration: 'none', background: r.bg, border: `1.5px solid ${r.color}30`, borderRadius: '1rem', padding: '1.25rem 1.75rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', flex: '1 1 180px', transition: 'all 0.2s', boxShadow: '0 2px 10px rgba(236,72,153,0.06)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = r.color; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 10px 30px ${r.color}25` }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = `${r.color}30`; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(236,72,153,0.06)' }}>
              <span style={{ fontSize: '2.25rem' }}>{r.emoji}</span>
              <p style={{ fontWeight: '900', fontSize: '1rem', color: r.color }}>{r.role}</p>
              <p style={{ color: '#7a4060', fontSize: '0.78rem', fontWeight: '600' }}>{r.sub}</p>
            </Link>
          ))}
        </div>
        <p style={{ color: '#7a4060', fontSize: '0.8rem', fontWeight: '500', marginTop: '1rem' }}>Choose your role to get started — it's free</p>
        </div>
      </section>

      {/* What is Giantess */}
      <section style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{ color: '#ec4899', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>The Fantasy Explained</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: '900', marginTop: '0.5rem', marginBottom: '1.75rem', color: '#1a0d16' }}>
            Size Difference,{' '}
            <span style={{ background: 'linear-gradient(135deg, #9d174d, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Infinite Desire</span>
          </h2>
          <p style={{ color: '#6b2d4a', lineHeight: '1.9', fontSize: '0.88rem', fontWeight: '500', marginBottom: '1.25rem' }}>
            The <strong style={{ color: '#be185d' }}>giantess fantasy</strong> — also called <strong style={{ color: '#be185d' }}>macro/micro kink</strong>, size fetish, or size difference dating — is one of the most creative, immersive, and emotionally charged adult fantasies in existence. At its core, it revolves around extreme size difference: a towering, powerful Giantess and a tiny, completely vulnerable partner existing in her world, entirely at her mercy. The contrast in scale is what makes every moment electric.
          </p>
          <p style={{ color: '#6b2d4a', lineHeight: '1.9', fontSize: '0.88rem', fontWeight: '500', marginBottom: '1.25rem' }}>
            The appeal runs deep into <strong style={{ color: '#be185d' }}>power dynamics</strong> — total dominance on one side, total surrender on the other. Whether the fantasy involves being cradled in a warm giant hand, tucked safely into a pocket and carried through the world, teased by enormous lips that could swallow you whole, or consumed in a slow and intimate soft vore scenario, every interaction carries a weight and intensity that vanilla fantasies simply cannot match. The Tiny is completely at the mercy of the Giantess — and for both, that's the entire point.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '5rem 2rem', background: 'linear-gradient(135deg, #fff0f6, #fce8f1)', borderTop: '1px solid #f0c4d8', borderBottom: '1px solid #f0c4d8' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ color: '#ec4899', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Simple as that</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '900', marginTop: '0.5rem', color: '#1a0d16' }}>How GiantessDating Works</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {steps.map((s) => (
              <div key={s.n} style={{ position: 'relative' }}>
                <div style={{ fontSize: '3.5rem', fontWeight: '900', color: 'rgba(236,72,153,0.15)', lineHeight: 1, marginBottom: '0.5rem', fontFamily: 'monospace' }}>{s.n}</div>
                <h3 style={{ fontWeight: '800', fontSize: '1.1rem', color: '#1a0d16', marginBottom: '0.5rem' }}>{s.title}</h3>
                <p style={{ color: '#7a4060', fontSize: '0.9rem', lineHeight: '1.7', fontWeight: '500' }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/auth" style={{ background: 'linear-gradient(135deg, #ec4899, #9d174d)', color: 'white', textDecoration: 'none', padding: '0.9rem 2.5rem', borderRadius: '9999px', fontWeight: '800', fontSize: '1rem', boxShadow: '0 4px 20px rgba(236,72,153,0.3)', display: 'inline-block' }}>
              Start Now — It's Free
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '5rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ color: '#ec4899', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Everything You Need</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '900', marginTop: '0.5rem', color: '#1a0d16' }}>Giantess Match, Giantess Chat & Community — All in One App</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {features.map((f) => (
            <div key={f.title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', background: '#ffffff', border: '1px solid #f0c4d8', borderRadius: '1rem', padding: '1.5rem', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#ec4899'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(236,72,153,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#f0c4d8'; e.currentTarget.style.boxShadow = 'none' }}>
              <span style={{ fontSize: '1.75rem', flexShrink: 0 }}>{f.icon}</span>
              <div>
                <h3 style={{ fontWeight: '800', marginBottom: '0.35rem', fontSize: '0.95rem', color: '#1a0d16' }}>{f.title}</h3>
                <p style={{ color: '#7a4060', fontSize: '0.85rem', lineHeight: '1.6', fontWeight: '500' }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="community" style={{ padding: '5rem 2rem', background: '#fff5f8', borderTop: '1px solid #f0c4d8' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ color: '#ec4899', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Real Stories</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.2rem)', fontWeight: '900', marginTop: '0.5rem', color: '#1a0d16' }}>
              They Found Their <span style={{ color: '#ec4899' }}>Giantess Match</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {testimonials.map((t) => (
              <div key={t.name} style={{ background: '#ffffff', border: '1px solid #f0c4d8', borderRadius: '1rem', padding: '1.75rem' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>💜</div>
                <p style={{ color: '#3d1528', fontSize: '0.9rem', lineHeight: '1.75', marginBottom: '1.25rem', fontStyle: 'italic', fontWeight: '500' }}>"{t.quote}"</p>
                <p style={{ fontWeight: '800', fontSize: '0.875rem', color: '#1a0d16' }}>{t.name}</p>
                <p style={{ color: '#be185d', fontSize: '0.78rem', fontWeight: '600', marginTop: '0.2rem' }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '6rem 2rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', background: 'linear-gradient(135deg, #fff0f6, #fce8f1)', border: '1px solid #f0c4d8', borderRadius: '1.5rem', padding: '3.5rem 2.5rem', boxShadow: '0 8px 40px rgba(236,72,153,0.1)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔥</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: '900', marginBottom: '1rem', color: '#1a0d16' }}>
            Ready to Feed Your <span style={{ background: 'linear-gradient(135deg, #9d174d, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Fantasy?</span>
          </h2>
          <p style={{ color: '#6b2d4a', marginBottom: '2rem', fontSize: '1rem', fontWeight: '500', lineHeight: '1.7' }}>
            Your kink. Your rules. Your story. Join a community that truly gets it.
          </p>
          <div style={{ display: 'flex', gap: '0.875rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/auth" style={{ background: 'linear-gradient(135deg, #ec4899, #9d174d)', color: 'white', textDecoration: 'none', padding: '0.9rem 2rem', borderRadius: '9999px', fontWeight: '800', fontSize: '1rem', boxShadow: '0 4px 20px rgba(236,72,153,0.3)' }}>
              Create Free Account 💋
            </Link>
            <Link to="/browse" style={{ background: 'white', border: '2px solid #f0c4d8', color: '#be185d', textDecoration: 'none', padding: '0.9rem 2rem', borderRadius: '9999px', fontWeight: '800', fontSize: '1rem' }}>
              Browse First 👀
            </Link>
          </div>
          <p style={{ color: '#7a4060', marginTop: '1.25rem', fontSize: '0.82rem', fontWeight: '500' }}>Free to join · 18+ only · Discreet & encrypted</p>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '3rem 2rem 5rem', maxWidth: '700px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: '900', marginBottom: '2rem', textAlign: 'center', color: '#1a0d16' }}>Giantess Dating FAQ</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqs.map(({ q, a }) => (
            <details key={q} style={{ background: '#ffffff', border: '1px solid #f0c4d8', borderRadius: '0.875rem', padding: '1.1rem 1.25rem', cursor: 'pointer' }}>
              <summary style={{ fontWeight: '800', fontSize: '0.95rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#1a0d16' }}>
                {q} <span style={{ color: '#ec4899' }}>+</span>
              </summary>
              <p style={{ color: '#7a4060', marginTop: '0.625rem', fontSize: '0.875rem', lineHeight: '1.75', fontWeight: '500' }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
