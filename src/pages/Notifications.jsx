import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const ROLE_EMOJI = { Giantess: '👑', Tiny: '🫦', Switch: '😈' }

export default function Notifications() {
  const { user } = useAuth()
  const [likes, setLikes] = useState([])
  const [matches, setMatches] = useState([])
  const [msgs, setMsgs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    // Likes received (no FK hint — fetch profiles separately)
    const { data: likesData } = await supabase
      .from('likes')
      .select('*')
      .eq('to_user', user.id)
      .order('created_at', { ascending: false })
      .limit(20)

    // My own likes (for mutual detection)
    const { data: myLikes } = await supabase.from('likes').select('to_user').eq('from_user', user.id)
    const myLikeIds = new Set((myLikes || []).map(l => l.to_user))

    // Fetch profiles for likers
    const likerIds = [...new Set((likesData || []).map(l => l.from_user))]
    let profilesMap = {}
    if (likerIds.length > 0) {
      const { data: profilesData } = await supabase
        .from('profiles').select('id, username, role, avatar_url').in('id', likerIds)
      ;(profilesData || []).forEach(p => { profilesMap[p.id] = p })
    }

    const likesWithProfiles = (likesData || []).map(l => ({ ...l, profiles: profilesMap[l.from_user] }))
    setLikes(likesWithProfiles)
    setMatches(likesWithProfiles.filter(l => myLikeIds.has(l.from_user)))

    // Recent messages received
    const { data: msgData } = await supabase
      .from('messages')
      .select('*')
      .eq('to_user', user.id)
      .order('created_at', { ascending: false })
      .limit(10)

    const senderIds = [...new Set((msgData || []).map(m => m.from_user))]
    let msgProfilesMap = {}
    if (senderIds.length > 0) {
      const { data: msgProfiles } = await supabase
        .from('profiles').select('id, username, role, avatar_url').in('id', senderIds)
      ;(msgProfiles || []).forEach(p => { msgProfilesMap[p.id] = p })
    }

    setMsgs((msgData || []).map(m => ({ ...m, profiles: msgProfilesMap[m.from_user] })))
    setLoading(false)
  }

  function timeAgo(ts) {
    const diff = Date.now() - new Date(ts)
    const m = Math.floor(diff / 60000)
    if (m < 1) return 'just now'
    if (m < 60) return `${m}m ago`
    const h = Math.floor(m / 60)
    if (h < 24) return `${h}h ago`
    return `${Math.floor(h / 24)}d ago`
  }

  const ROLE_BG = {
    Giantess: 'linear-gradient(135deg, #f9c4d8, #ec4899)',
    Tiny: 'linear-gradient(135deg, #d4c4f9, #8b5cf6)',
    Switch: 'linear-gradient(135deg, #fca5a5, #ef4444)',
  }

  const Avatar = ({ p }) => (
    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: ROLE_BG[p?.role] || '#fce8f1', border: '1px solid #e8b0cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', overflow: 'hidden', flexShrink: 0 }}>
      {p?.avatar_url ? <img src={p.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : ROLE_EMOJI[p?.role]}
    </div>
  )

  const Section = ({ title, count, children, empty }) => (
    <div>
      <h2 style={{ fontWeight: '800', fontSize: '1rem', color: '#1a0d16', marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {title}
        <span style={{ background: 'rgba(236,72,153,0.15)', color: '#be185d', fontSize: '0.75rem', padding: '0.15rem 0.6rem', borderRadius: '9999px', fontWeight: '700' }}>{count}</span>
      </h2>
      {count === 0
        ? <p style={{ color: '#7a4060', fontSize: '0.875rem', background: '#fff', border: '1px solid #f0c4d8', borderRadius: '0.75rem', padding: '1.25rem' }}>{empty}</p>
        : <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>{children}</div>
      }
    </div>
  )

  const Row = ({ to, left, name, sub, time }) => (
    <Link to={to} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem', background: '#fff', border: '1px solid #f0c4d8', borderRadius: '0.875rem', padding: '1rem 1.25rem', transition: 'border-color 0.2s' }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#ec4899'}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#f0c4d8'}>
      {left}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: '800', color: '#1a0d16', fontSize: '0.9rem' }}>{name}</p>
        <p style={{ color: '#7a4060', fontSize: '0.78rem', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{sub}</p>
      </div>
      <span style={{ color: '#7a4060', fontSize: '0.72rem', flexShrink: 0 }}>{time}</span>
    </Link>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8' }}>
      <Navbar />
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '6rem 1.5rem 3rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '0.25rem', color: '#1a0d16' }}>Notifications</h1>
        <p style={{ color: '#7a4060', marginBottom: '2.5rem' }}>Your activity at a glance</p>

        {loading ? (
          <div style={{ textAlign: 'center', color: '#7a4060', padding: '3rem' }}>Loading...</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            <Section title="💜 Mutual Matches" count={matches.length} empty="No mutual matches yet. Keep liking!">
              {matches.map(l => (
                <Row key={l.id} to={`/profile/${l.from_user}`}
                  left={<Avatar p={l.profiles} />}
                  name={l.profiles?.username || 'Unknown'}
                  sub={`${ROLE_EMOJI[l.profiles?.role]} ${l.profiles?.role} · You matched! 🎉`}
                  time={timeAgo(l.created_at)} />
              ))}
            </Section>

            <Section title="🤍 Likes Received" count={likes.length} empty="No likes yet. Complete your profile to attract matches!">
              {likes.map(l => (
                <Row key={l.id} to={`/profile/${l.from_user}`}
                  left={<Avatar p={l.profiles} />}
                  name={l.profiles?.username || 'Unknown'}
                  sub={`${ROLE_EMOJI[l.profiles?.role]} ${l.profiles?.role} · liked your profile`}
                  time={timeAgo(l.created_at)} />
              ))}
            </Section>

            <Section title="💬 Recent Messages" count={msgs.length} empty="No messages yet.">
              {msgs.map(m => (
                <Row key={m.id} to="/messages"
                  left={<Avatar p={m.profiles} />}
                  name={m.profiles?.username || 'Unknown'}
                  sub={m.content}
                  time={timeAgo(m.created_at)} />
              ))}
            </Section>

          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
