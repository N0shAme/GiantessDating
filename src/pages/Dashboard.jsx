import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const ROLE_EMOJI = { Giantess: '👑', Tiny: '🫦', Switch: '😈' }

const inputStyle = {
  width: '100%', background: '#fdf4f8', border: '1px solid #e8b0cc',
  borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#1a0d16',
  fontSize: '0.875rem', outline: 'none',
}
const selectStyle = { ...inputStyle, cursor: 'pointer' }
const labelStyle = { display: 'block', fontSize: '0.8rem', color: '#7a4060', marginBottom: '0.35rem', fontWeight: '600' }

function Field({ label, children }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}

function CreateProfileForm({ userId, onCreated }) {
  const [form, setForm] = useState({ username: '', role: 'Giantess', gender: '', age: '', height: '', orientation: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  async function handleCreate(e) {
    e.preventDefault()
    setSaving(true)
    const payload = { id: userId, username: form.username, role: form.role }
    if (form.gender) payload.gender = form.gender
    if (form.age) payload.age = parseInt(form.age)
    if (form.height) payload.height = form.height
    if (form.orientation) payload.orientation = form.orientation
    const { data, error } = await supabase.from('profiles').insert(payload).select().single()
    if (error) { setError(error.message); setSaving(false); return }
    onCreated(data)
  }

  return (
    <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', width: '100%', maxWidth: '380px', background: '#fff', border: '1px solid #f0c4d8', borderRadius: '1rem', padding: '1.75rem' }}>
      <h3 style={{ fontWeight: '900', color: '#1a0d16', marginBottom: '0.25rem' }}>Complete your profile</h3>
      {error && <p style={{ color: '#be185d', fontSize: '0.82rem', background: '#fff0f3', padding: '0.5rem 0.75rem', borderRadius: '0.5rem' }}>{error}</p>}
      <Field label="Username *">
        <input required value={form.username} onChange={set('username')} placeholder="Your display name" style={inputStyle} />
      </Field>
      <Field label="Role *">
        <select value={form.role} onChange={set('role')} style={selectStyle}>
          <option value="Giantess">👑 Giantess</option>
          <option value="Tiny">🫦 Tiny</option>
          <option value="Switch">😈 Switch</option>
        </select>
      </Field>
      <Field label="Gender">
        <select value={form.gender} onChange={set('gender')} style={selectStyle}>
          <option value="">Prefer not to say</option>
          <option>Woman</option><option>Man</option><option>Non-binary</option>
          <option>Transgender woman</option><option>Transgender man</option><option>Other</option>
        </select>
      </Field>
      <Field label="Age (optional)">
        <input type="number" min="18" max="99" value={form.age} onChange={set('age')} placeholder="e.g. 24" style={inputStyle} />
      </Field>
      <Field label="Height (optional)">
        <input value={form.height} onChange={set('height')} placeholder="e.g. 5'7 / 170cm" style={inputStyle} />
      </Field>
      <Field label="Orientation">
        <select value={form.orientation} onChange={set('orientation')} style={selectStyle}>
          <option value="">Prefer not to say</option>
          <option>Straight</option><option>Gay</option><option>Lesbian</option>
          <option>Bisexual</option><option>Pansexual</option><option>Asexual</option><option>Other</option>
        </select>
      </Field>
      <button type="submit" disabled={saving}
        style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.8rem', fontWeight: '800', cursor: saving ? 'not-allowed' : 'pointer', fontSize: '0.95rem', opacity: saving ? 0.7 : 1, marginTop: '0.25rem' }}>
        {saving ? 'Creating...' : 'Create Profile →'}
      </button>
    </form>
  )
}

export default function Dashboard() {
  const { user, profile, setProfile } = useAuth()
  const [tab, setTab] = useState('profile')
  const [matches, setMatches] = useState([])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    bio: '', location: '', height: '', weight: '',
    gender: '', orientation: '', looking_for: '', experience: '', age: '',
    photos: [],
  })
  const photoRef = useRef()

  useEffect(() => {
    if (profile) setForm({
      bio: profile.bio || '',
      location: profile.location || '',
      height: profile.height || '',
      weight: profile.weight || '',
      gender: profile.gender || '',
      orientation: profile.orientation || '',
      looking_for: profile.looking_for || '',
      experience: profile.experience || '',
      age: profile.age || '',
      photos: profile.photos || [],
    })
  }, [profile])

  useEffect(() => { if (user) fetchMatches() }, [user])

  async function fetchMatches() {
    const { data: myLikes } = await supabase.from('likes').select('to_user').eq('from_user', user.id)
    const { data: likedMe } = await supabase.from('likes').select('from_user').eq('to_user', user.id)
    if (!myLikes || !likedMe) return
    const myLikeIds = new Set(myLikes.map(l => l.to_user))
    const mutualIds = likedMe.filter(l => myLikeIds.has(l.from_user)).map(l => l.from_user)
    if (!mutualIds.length) return
    const { data } = await supabase.from('profiles').select('*').in('id', mutualIds)
    setMatches(data || [])
  }

  async function saveProfile() {
    setSaving(true)
    const updates = { ...form, age: form.age ? parseInt(form.age) : null }
    const { data, error } = await supabase.from('profiles').update(updates).eq('id', user.id).select().single()
    if (!error) { setProfile(data); setSaved(true); setTimeout(() => setSaved(false), 2000) }
    setSaving(false)
  }

  async function handleAvatarUpload(e) {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const ext = file.name.split('.').pop()
    const path = `${user.id}.${ext}`
    const { error: upErr } = await supabase.storage.from('avatars').upload(path, file, { upsert: true })
    if (upErr) { setUploading(false); return }
    const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(path)
    const { data } = await supabase.from('profiles').update({ avatar_url: publicUrl }).eq('id', user.id).select().single()
    setProfile(data)
    setUploading(false)
  }

  async function handlePhotoUpload(e) {
    const file = e.target.files[0]
    if (!file) return
    const currentPhotos = form.photos || []
    if (currentPhotos.length >= 6) { alert('Max 6 photos in gallery'); return }
    const ext = file.name.split('.').pop()
    const path = `${user.id}/gallery_${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('avatars').upload(path, file, { upsert: false })
    if (error) { console.error(error); return }
    const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(path)
    const newPhotos = [...currentPhotos, publicUrl]
    setForm(f => ({ ...f, photos: newPhotos }))
    await supabase.from('profiles').update({ photos: newPhotos }).eq('id', user.id)
    const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    if (data) setProfile(data)
  }

  async function deletePhoto(url) {
    const newPhotos = (form.photos || []).filter(p => p !== url)
    setForm(f => ({ ...f, photos: newPhotos }))
    await supabase.from('profiles').update({ photos: newPhotos }).eq('id', user.id)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const tabs = [
    { id: 'profile', label: '👤 My Profile' },
    { id: 'matches', label: `💜 Matches${matches.length ? ` (${matches.length})` : ''}` },
    { id: 'settings', label: '⚙️ Settings' },
  ]

  if (!profile) return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', padding: '2rem' }}>
      <div style={{ fontSize: '3rem' }}>👤</div>
      <p style={{ fontWeight: '800', fontSize: '1.1rem', color: '#1a0d16' }}>Complete your profile to get started</p>
      <CreateProfileForm userId={user?.id} onCreated={setProfile} />
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#fdf4f8' }}>
      <Navbar />
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '6rem 1.5rem 3rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '0.25rem' }}>My Dashboard</h1>
        <p style={{ color: '#7a4060', marginBottom: '2rem' }}>Manage your profile and connections</p>

        <div style={{ display: 'flex', gap: '0.25rem', background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '0.75rem', padding: '4px', marginBottom: '2rem', width: 'fit-content' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ padding: '0.6rem 1.25rem', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', background: tab === t.id ? 'linear-gradient(135deg, #ec4899, #be185d)' : 'transparent', color: tab === t.id ? 'white' : '#7a4060', fontWeight: '600', fontSize: '0.875rem', transition: 'all 0.2s' }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'profile' && (
          <div className="gd-dash-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Avatar */}
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => fileRef.current?.click()}>
                  <div style={{ width: '88px', height: '88px', borderRadius: '50%', border: '3px solid #ec4899', background: '#fce8f1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', overflow: 'hidden' }}>
                    {profile.avatar_url
                      ? <img src={profile.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : ROLE_EMOJI[profile.role]}
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, right: 0, background: '#ec4899', borderRadius: '50%', width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white', fontSize: '0.75rem' }}>
                    {uploading ? '⏳' : '📷'}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
                </div>
                <div>
                  <h2 style={{ fontWeight: '900', fontSize: '1.2rem', color: '#1a0d16' }}>{profile.username}</h2>
                  <span style={{ background: 'rgba(236,72,153,0.15)', color: '#be185d', fontSize: '0.75rem', fontWeight: '700', padding: '0.2rem 0.7rem', borderRadius: '9999px' }}>
                    {ROLE_EMOJI[profile.role]} {profile.role}
                  </span>
                  <p style={{ color: '#7a4060', fontSize: '0.78rem', marginTop: '0.35rem' }}>Click the photo to change it</p>
                </div>
              </div>

              {/* Bio */}
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h3 style={{ fontWeight: '800', marginBottom: '0.875rem', color: '#1a0d16' }}>About Me</h3>
                <textarea value={form.bio} onChange={set('bio')} rows={4}
                  placeholder="Tell others about yourself, your kinks, what you're looking for..."
                  style={{ ...inputStyle, resize: 'vertical', lineHeight: '1.65' }} />
              </div>

              {/* Identity */}
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h3 style={{ fontWeight: '800', marginBottom: '1rem', color: '#1a0d16' }}>Identity</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
                  <Field label="Gender">
                    <select value={form.gender} onChange={set('gender')} style={selectStyle}>
                      <option value="">Prefer not to say</option>
                      <option>Woman</option><option>Man</option><option>Non-binary</option>
                      <option>Transgender woman</option><option>Transgender man</option><option>Other</option>
                    </select>
                  </Field>
                  <Field label="Age (optional)">
                    <input type="number" min="18" max="99" value={form.age} onChange={set('age')} placeholder="e.g. 24" style={inputStyle} />
                  </Field>
                  <Field label="Sexual Orientation">
                    <select value={form.orientation} onChange={set('orientation')} style={selectStyle}>
                      <option value="">Prefer not to say</option>
                      <option>Straight</option><option>Gay</option><option>Lesbian</option>
                      <option>Bisexual</option><option>Pansexual</option><option>Asexual</option><option>Other</option>
                    </select>
                  </Field>
                  <Field label="Location">
                    <input value={form.location} onChange={set('location')} placeholder="City, Country" style={inputStyle} />
                  </Field>
                </div>
              </div>

              {/* Physical */}
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h3 style={{ fontWeight: '800', marginBottom: '1rem', color: '#1a0d16' }}>Physical Info <span style={{ color: '#7a4060', fontSize: '0.78rem', fontWeight: '500' }}>(optional)</span></h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
                  <Field label="Height">
                    <input value={form.height} onChange={set('height')} placeholder="e.g. 5'7 / 170cm" style={inputStyle} />
                  </Field>
                  <Field label="Weight">
                    <input value={form.weight} onChange={set('weight')} placeholder="e.g. 130lbs / 59kg" style={inputStyle} />
                  </Field>
                </div>
              </div>

              {/* Kink profile */}
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h3 style={{ fontWeight: '800', marginBottom: '1rem', color: '#1a0d16' }}>Kink Profile</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  <Field label="Looking For">
                    <select value={form.looking_for} onChange={set('looking_for')} style={selectStyle}>
                      <option value="">Select...</option>
                      <option>Casual roleplay</option>
                      <option>Serious dating</option>
                      <option>Long-term connection</option>
                      <option>Art & story sharing</option>
                      <option>Friendship & community</option>
                      <option>Open to anything</option>
                    </select>
                  </Field>
                  <Field label="Experience Level">
                    <select value={form.experience} onChange={set('experience')} style={selectStyle}>
                      <option value="">Select...</option>
                      <option>New to the community</option>
                      <option>Some experience</option>
                      <option>Experienced</option>
                      <option>Veteran — been here for years</option>
                    </select>
                  </Field>
                </div>
              </div>

              {/* Gallery */}
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h3 style={{ fontWeight: '800', color: '#1a0d16' }}>Photo Gallery <span style={{ color: '#7a4060', fontSize: '0.78rem', fontWeight: '500' }}>({(form.photos || []).length}/6)</span></h3>
                  {(form.photos || []).length < 6 && (
                    <button onClick={() => photoRef.current?.click()}
                      style={{ background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.3)', color: '#be185d', borderRadius: '0.5rem', padding: '0.4rem 0.875rem', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}>
                      + Add Photo
                    </button>
                  )}
                  <input ref={photoRef} type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                </div>
                {(form.photos || []).length === 0 ? (
                  <div onClick={() => photoRef.current?.click()}
                    style={{ border: '2px dashed #e8b0cc', borderRadius: '0.75rem', padding: '2rem', textAlign: 'center', cursor: 'pointer', color: '#7a4060', fontSize: '0.875rem' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📷</div>
                    Click to add photos to your gallery
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                    {(form.photos || []).map((url, i) => (
                      <div key={i} style={{ position: 'relative', aspectRatio: '1', borderRadius: '0.625rem', overflow: 'hidden', border: '1px solid #e8b0cc' }}>
                        <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button onClick={() => deletePhoto(url)}
                          style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(0,0,0,0.6)', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          ✕
                        </button>
                      </div>
                    ))}
                    {(form.photos || []).length < 6 && (
                      <div onClick={() => photoRef.current?.click()}
                        style={{ aspectRatio: '1', border: '2px dashed #e8b0cc', borderRadius: '0.625rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#7a4060', fontSize: '1.5rem' }}>
                        +
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button onClick={saveProfile} disabled={saving}
                  style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.75rem 2rem', fontWeight: '800', cursor: saving ? 'not-allowed' : 'pointer', fontSize: '0.95rem', opacity: saving ? 0.7 : 1 }}>
                  {saving ? 'Saving...' : 'Save Profile'}
                </button>
                {saved && <span style={{ color: '#22c55e', fontSize: '0.875rem', fontWeight: '700' }}>✓ Saved!</span>}
              </div>
            </div>

            {/* Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.5rem' }}>
                <h3 style={{ fontWeight: '800', marginBottom: '1rem', color: '#1a0d16' }}>Your Stats</h3>
                {[
                  { label: '💜 Matches', value: matches.length },
                  { label: '📅 Joined', value: new Date(profile.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
                  { label: '✓ Verified', value: profile.verified ? 'Yes' : 'No' },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #fce8f1' }}>
                    <span style={{ color: '#7a4060', fontSize: '0.82rem' }}>{s.label}</span>
                    <span style={{ fontWeight: '700', fontSize: '0.82rem' }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'matches' && (
          <div>
            {matches.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#7a4060' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💜</div>
                <p style={{ fontWeight: '700', marginBottom: '0.5rem' }}>No mutual matches yet</p>
                <p style={{ fontSize: '0.85rem' }}>Like profiles on Browse — when they like you back, you match!</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                {matches.map(p => (
                  <div key={p.id} style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', textAlign: 'center' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: '2px solid #ec4899', background: '#fce8f1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', overflow: 'hidden' }}>
                      {p.avatar_url ? <img src={p.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : ROLE_EMOJI[p.role]}
                    </div>
                    <p style={{ fontWeight: '800', color: '#1a0d16', fontSize: '0.9rem' }}>{p.username}</p>
                    <p style={{ color: '#7a4060', fontSize: '0.78rem' }}>{ROLE_EMOJI[p.role]} {p.role}</p>
                    <span style={{ background: 'rgba(236,72,153,0.15)', color: '#be185d', fontSize: '0.72rem', padding: '0.2rem 0.6rem', borderRadius: '9999px', fontWeight: '600' }}>💜 Matched</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'settings' && (
          <div style={{ background: '#ffffff', border: '1px solid #e8b0cc', borderRadius: '1rem', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '480px' }}>
            <div>
              <label style={labelStyle}>Email</label>
              <input type="email" value={user.email} disabled style={{ ...inputStyle, background: '#f5f5f5', color: '#7a4060' }} />
            </div>
            <div>
              <label style={labelStyle}>Username</label>
              <input value={profile.username} disabled style={{ ...inputStyle, background: '#f5f5f5', color: '#7a4060' }} />
            </div>
            <div style={{ paddingTop: '0.5rem', borderTop: '1px solid #e8b0cc' }}>
              <button onClick={handleLogout}
                style={{ background: 'transparent', color: '#be185d', border: '1.5px solid #be185d', borderRadius: '0.5rem', padding: '0.7rem 1.5rem', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                Log Out
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
