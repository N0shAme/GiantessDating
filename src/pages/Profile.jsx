import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const ROLE_EMOJI = { Giantess: '👑', Tiny: '🫦', Switch: '😈' }

export default function Profile() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [similar, setSimilar] = useState([])
  const [liked, setLiked] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchProfile() }, [id])

  async function fetchProfile() {
    setLoading(true)
    const { data } = await supabase.from('profiles').select('*').eq('id', id).single()
    if (!data) { setLoading(false); return }
    setProfile(data)
    const { data: sim } = await supabase.from('profiles').select('*').eq('role', data.role).neq('id', id).limit(3)
    setSimilar(sim || [])
    if (user) {
      const { data: like } = await supabase.from('likes').select('id').eq('from_user', user.id).eq('to_user', id).single()
      setLiked(!!like)
    }
    setLoading(false)
  }

  async function toggleLike() {
    if (!user) { navigate('/auth'); return }
    if (liked) {
      await supabase.from('likes').delete().eq('from_user', user.id).eq('to_user', id)
    } else {
      await supabase.from('likes').insert({ from_user: user.id, to_user: id })
    }
    setLiked(!liked)
  }

  async function startMessage() {
    if (!user) { navigate('/auth'); return }
    await supabase.from('messages').insert({ from_user: user.id, to_user: id, content: '👋 Hey!' })
    navigate('/messages')
  }

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7a4060' }}>Loading...</div>
  )
  if (!profile) return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
      <p style={{ color: '#7a4060', fontWeight: '700' }}>Profile not found.</p>
      <Link to="/browse" style={{ color: '#ec4899' }}>← Back to Browse</Link>
    </div>
  )

  const isOwnProfile = user?.id === id

  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8' }}>
      <Navbar />
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '6rem 1.5rem 3rem' }}>
        <Link to="/browse" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#7a4060', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '2rem' }}>
          ← Back to Browse
        </Link>

        {/* Header card */}
        <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1.25rem', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ height: '140px', background: 'linear-gradient(135deg, rgba(190,24,93,0.4), rgba(236,72,153,0.2), rgba(253,244,248,0))' }} />
          <div style={{ padding: '0 2rem 2rem', marginTop: '-56px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
                <div style={{ width: '110px', height: '110px', borderRadius: '50%', border: '4px solid #ffffff', background: '#fce8f1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', overflow: 'hidden', flexShrink: 0 }}>
                  {profile.avatar_url
                    ? <img src={profile.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : ROLE_EMOJI[profile.role]}
                </div>
                <div style={{ paddingBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1a0d16' }}>{profile.username}</h1>
                    {profile.verified && <span style={{ background: 'rgba(236,72,153,0.2)', color: '#be185d', fontSize: '0.75rem', fontWeight: '700', padding: '0.2rem 0.6rem', borderRadius: '9999px' }}>✓ Verified</span>}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '0.4rem', flexWrap: 'wrap' }}>
                    <span style={{ background: 'rgba(236,72,153,0.15)', color: '#be185d', fontSize: '0.8rem', fontWeight: '600', padding: '0.25rem 0.7rem', borderRadius: '9999px' }}>
                      {ROLE_EMOJI[profile.role]} {profile.role}
                    </span>
                    {profile.age && <span style={{ color: '#7a4060', fontSize: '0.82rem' }}>🎂 {profile.age} ans</span>}
                    {profile.location && <span style={{ color: '#7a4060', fontSize: '0.82rem' }}>📍 {profile.location}</span>}
                    {profile.gender && <span style={{ color: '#7a4060', fontSize: '0.82rem' }}>{profile.gender}</span>}
                    {profile.orientation && <span style={{ color: '#7a4060', fontSize: '0.82rem' }}>{profile.orientation}</span>}
                  </div>
                </div>
              </div>
              {!isOwnProfile && (
                <div style={{ display: 'flex', gap: '0.75rem', paddingBottom: '0.5rem', flexWrap: 'wrap' }}>
                  <button onClick={toggleLike}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: liked ? 'rgba(236,72,153,0.2)' : 'transparent', border: `1px solid ${liked ? '#ec4899' : '#e8b0cc'}`, borderRadius: '0.5rem', padding: '0.6rem 1.25rem', color: liked ? '#be185d' : '#1a0d16', cursor: 'pointer', fontWeight: '600', fontSize: '0.875rem', transition: 'all 0.2s' }}>
                    {liked ? '💜 Liked' : '🤍 Like'}
                  </button>
                  <button onClick={startMessage}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.6rem 1.25rem', fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer' }}>
                    💬 Message
                  </button>
                </div>
              )}
              {isOwnProfile && (
                <Link to="/dashboard" style={{ color: '#ec4899', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600', paddingBottom: '0.5rem' }}>
                  ✏️ Edit Profile
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="gd-profile-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {profile.bio && (
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h2 style={{ fontWeight: '800', marginBottom: '0.75rem', fontSize: '1rem', color: '#1a0d16' }}>About Me</h2>
                <p style={{ color: '#5a1e3a', lineHeight: '1.8', fontSize: '0.9rem' }}>{profile.bio}</p>
              </div>
            )}

            {(profile.scenarios?.length > 0) && (
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h2 style={{ fontWeight: '800', marginBottom: '0.75rem', fontSize: '1rem', color: '#1a0d16' }}>Favorite Scenarios</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {profile.scenarios.map(s => (
                    <span key={s} style={{ background: 'rgba(236,72,153,0.12)', border: '1px solid rgba(236,72,153,0.25)', color: '#be185d', fontSize: '0.82rem', padding: '0.3rem 0.8rem', borderRadius: '9999px', fontWeight: '500' }}>{s}</span>
                  ))}
                </div>
              </div>
            )}

            {(profile.preferences?.length > 0) && (
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h2 style={{ fontWeight: '800', marginBottom: '0.75rem', fontSize: '1rem', color: '#1a0d16' }}>Preferences</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {profile.preferences.map(p => (
                    <span key={p} style={{ background: '#fce8f1', border: '1px solid #e8b0cc', color: '#7a4060', fontSize: '0.82rem', padding: '0.3rem 0.8rem', borderRadius: '9999px' }}>{p}</span>
                  ))}
                </div>
              </div>
            )}

            {(profile.photos?.length > 0) && (
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h2 style={{ fontWeight: '800', marginBottom: '0.875rem', fontSize: '1rem', color: '#1a0d16' }}>Gallery</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {profile.photos.map((url, i) => (
                    <div key={i} style={{ aspectRatio: '1', borderRadius: '0.625rem', overflow: 'hidden', border: '1px solid #e8b0cc' }}>
                      <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
              <h2 style={{ fontWeight: '800', marginBottom: '1rem', fontSize: '1rem', color: '#1a0d16' }}>Profile Info</h2>
              {[
                profile.looking_for && { label: '🎯 Looking for', value: profile.looking_for },
                profile.experience && { label: '⭐ Experience', value: profile.experience },
                profile.height && { label: '📏 Height', value: profile.height },
                profile.weight && { label: '⚖️ Weight', value: profile.weight },
                { label: '📅 Joined', value: new Date(profile.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
              ].filter(Boolean).map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #fce8f1', gap: '0.5rem' }}>
                  <span style={{ color: '#7a4060', fontSize: '0.82rem' }}>{s.label}</span>
                  <span style={{ fontWeight: '600', fontSize: '0.82rem', color: '#1a0d16', textAlign: 'right' }}>{s.value}</span>
                </div>
              ))}
            </div>

            {similar.length > 0 && (
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h2 style={{ fontWeight: '800', marginBottom: '1rem', fontSize: '1rem', color: '#1a0d16' }}>Similar Profiles</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {similar.map(p => (
                    <Link key={p.id} to={`/profile/${p.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fce8f1', border: '1px solid #e8b0cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', overflow: 'hidden', flexShrink: 0 }}>
                        {p.avatar_url ? <img src={p.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : ROLE_EMOJI[p.role]}
                      </div>
                      <div>
                        <p style={{ fontWeight: '700', color: '#1a0d16', fontSize: '0.875rem' }}>{p.username}</p>
                        <p style={{ color: '#7a4060', fontSize: '0.75rem' }}>{ROLE_EMOJI[p.role]} {p.role}{p.age ? ` · ${p.age} ans` : ''}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div style={{ background: 'rgba(236,72,153,0.08)', border: '1px solid rgba(236,72,153,0.2)', borderRadius: '1rem', padding: '1.25rem' }}>
              <p style={{ color: '#be185d', fontSize: '0.8rem', lineHeight: '1.6' }}>
                🔒 <strong>Remember:</strong> All interactions are consensual fantasy only. <Link to="/safety" style={{ color: '#be185d' }}>Report</Link> any concerning behavior.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
