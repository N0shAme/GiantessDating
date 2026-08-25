import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const ROLE_FILTERS = ['All', 'Giantess', 'Tiny', 'Switch']
const SCENARIO_FILTERS = ['All', 'Gentle', 'Dominant', 'Macro/Micro', 'Nurturing', 'Roleplay', 'Vore']

const ROLE_EMOJI = { Giantess: '👑', Tiny: '🫦', Switch: '😈' }
const ROLE_BG = {
  Giantess: 'linear-gradient(135deg, #f9c4d8, #ec4899)',
  Tiny: 'linear-gradient(135deg, #d4c4f9, #8b5cf6)',
  Switch: 'linear-gradient(135deg, #fca5a5, #ef4444)',
}

export default function Browse() {
  const { user } = useAuth()
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [roleFilter, setRoleFilter] = useState('All')
  const [scenarioFilter, setScenarioFilter] = useState('All')
  const [liked, setLiked] = useState({})
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchProfiles()
    fetchLikes()
  }, [])

  async function fetchProfiles() {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .neq('id', user?.id)
      .order('created_at', { ascending: false })
    setProfiles(data || [])
    setLoading(false)
  }

  async function fetchLikes() {
    const { data } = await supabase
      .from('likes')
      .select('to_user')
      .eq('from_user', user?.id)
    if (data) {
      const likedMap = {}
      data.forEach(l => { likedMap[l.to_user] = true })
      setLiked(likedMap)
    }
  }

  async function toggleLike(profileId) {
    if (liked[profileId]) {
      await supabase.from('likes').delete().eq('from_user', user.id).eq('to_user', profileId)
      setLiked(prev => ({ ...prev, [profileId]: false }))
    } else {
      await supabase.from('likes').insert({ from_user: user.id, to_user: profileId })
      setLiked(prev => ({ ...prev, [profileId]: true }))
    }
  }

  const filtered = profiles.filter(p => {
    const matchRole = roleFilter === 'All' || p.role === roleFilter
    const matchScenario = scenarioFilter === 'All' ||
      (p.scenarios || []).some(s => s.toLowerCase().includes(scenarioFilter.toLowerCase())) ||
      (p.preferences || []).some(s => s.toLowerCase().includes(scenarioFilter.toLowerCase()))
    const matchSearch = !search ||
      p.username?.toLowerCase().includes(search.toLowerCase()) ||
      p.bio?.toLowerCase().includes(search.toLowerCase())
    return matchRole && matchScenario && matchSearch
  })

  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8' }}>
      <Navbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 1.5rem 3rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>Browse Profiles</h1>
          <p style={{ color: '#7a4060' }}>Find your perfect size match</p>
        </div>

        {/* Search & Filters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search by username or bio..."
            style={{ width: '100%', maxWidth: '400px', background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '0.625rem', padding: '0.7rem 1rem', color: '#1a0d16', fontSize: '0.9rem', outline: 'none' }} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ color: '#7a4060', fontSize: '0.8rem', marginRight: '0.25rem' }}>Role:</span>
            {ROLE_FILTERS.map(r => (
              <button key={r} onClick={() => setRoleFilter(r)}
                style={{ padding: '0.35rem 0.9rem', borderRadius: '9999px', border: `1px solid ${roleFilter === r ? '#ec4899' : '#e8b0cc'}`, background: roleFilter === r ? 'rgba(236,72,153,0.2)' : 'transparent', color: roleFilter === r ? '#be185d' : '#7a4060', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', transition: 'all 0.15s' }}>
                {r}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ color: '#7a4060', fontSize: '0.8rem', marginRight: '0.25rem' }}>Scenario:</span>
            {SCENARIO_FILTERS.map(s => (
              <button key={s} onClick={() => setScenarioFilter(s)}
                style={{ padding: '0.35rem 0.9rem', borderRadius: '9999px', border: `1px solid ${scenarioFilter === s ? '#ec4899' : '#e8b0cc'}`, background: scenarioFilter === s ? 'rgba(236,72,153,0.2)' : 'transparent', color: scenarioFilter === s ? '#be185d' : '#7a4060', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', transition: 'all 0.15s' }}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#7a4060' }}>Loading profiles...</div>
        ) : (
          <>
            <p style={{ color: '#6b2d4a', fontSize: '0.85rem', marginBottom: '1.25rem' }}>{filtered.length} profile{filtered.length !== 1 ? 's' : ''} found</p>
            <div className="gd-browse-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
              {filtered.map(profile => (
                <div key={profile.id} style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', overflow: 'hidden', transition: 'border-color 0.2s, transform 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#be185d'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8b0cc'; e.currentTarget.style.transform = 'translateY(0)' }}>
                  <div style={{ position: 'relative', padding: '1.5rem 1.5rem 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div style={{ width: '72px', height: '72px', borderRadius: '50%', border: '2px solid #e8b0cc', background: profile.avatar_url ? '#fce8f1' : (ROLE_BG[profile.role] || '#fce8f1'), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', overflow: 'hidden' }}>
                      {profile.avatar_url
                        ? <img src={profile.avatar_url} alt={profile.username} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                        : ROLE_EMOJI[profile.role] || '👤'}
                    </div>
                    <button onClick={() => toggleLike(profile.id)}
                      style={{ background: liked[profile.id] ? 'rgba(236,72,153,0.2)' : 'transparent', border: `1px solid ${liked[profile.id] ? '#ec4899' : '#e8b0cc'}`, borderRadius: '50%', width: '38px', height: '38px', cursor: 'pointer', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                      {liked[profile.id] ? '💜' : '🤍'}
                    </button>
                  </div>
                  <div style={{ padding: '0.75rem 1.5rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <h3 style={{ fontWeight: '700', fontSize: '1rem' }}>{profile.username}</h3>
                      {profile.verified && <span style={{ color: '#ec4899', fontSize: '0.9rem' }}>✓</span>}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                      <span style={{ background: 'rgba(236,72,153,0.15)', color: '#be185d', fontSize: '0.75rem', fontWeight: '600', padding: '0.2rem 0.6rem', borderRadius: '9999px' }}>
                        {ROLE_EMOJI[profile.role]} {profile.role}
                      </span>
                      {profile.age && <span style={{ color: '#6b2d4a', fontSize: '0.75rem' }}>{profile.age} ans</span>}
                      {profile.location && <span style={{ color: '#6b2d4a', fontSize: '0.75rem' }}>{profile.location}</span>}
                    </div>
                    <p style={{ color: '#7a4060', fontSize: '0.82rem', lineHeight: '1.55', marginBottom: '1rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                      {profile.bio || 'No bio yet.'}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                      {(profile.preferences || []).slice(0, 3).map(p => (
                        <span key={p} style={{ background: '#fce8f1', border: '1px solid #e8b0cc', color: '#7a4060', fontSize: '0.72rem', padding: '0.2rem 0.55rem', borderRadius: '9999px' }}>{p}</span>
                      ))}
                    </div>
                    <Link to={`/profile/${profile.id}`}
                      style={{ display: 'block', textAlign: 'center', background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', textDecoration: 'none', padding: '0.6rem', borderRadius: '0.5rem', fontWeight: '600', fontSize: '0.875rem' }}>
                      View Profile
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#6b2d4a' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                <p>No profiles found. Be the first to join!</p>
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </div>
  )
}
