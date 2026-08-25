import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const ROLE_EMOJI = { Giantess: '👑', Tiny: '🫦', Switch: '😈' }

const ROOMS = [
  { id: 'general', label: '🌐 General', desc: 'Open discussion for everyone' },
  { id: 'giantess', label: '👑 Giantess Lounge', desc: 'For Giantesses only' },
  { id: 'tiny', label: '🫦 Tiny Corner', desc: 'For Tinies only' },
  { id: 'rp', label: '🎭 Roleplay', desc: 'Find RP partners' },
  { id: 'art', label: '🎨 Art & Stories', desc: 'Share your creations' },
]

export default function Community() {
  const { user, profile } = useAuth()
  const [room, setRoom] = useState('general')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const bottomRef = useRef()

  useEffect(() => {
    fetchMessages(room)
    const channel = supabase
      .channel(`community-${room}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'community_messages', filter: `room=eq.${room}` },
        payload => setMessages(prev => [...prev, payload.new]))
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [room])

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  async function fetchMessages(r) {
    const { data } = await supabase
      .from('community_messages')
      .select('*, profiles(username, role, avatar_url)')
      .eq('room', r)
      .order('created_at', { ascending: true })
      .limit(100)
    setMessages(data || [])
  }

  async function sendMessage(e) {
    e.preventDefault()
    if (!input.trim()) return
    const optimistic = {
      id: Date.now(), room, content: input.trim(), created_at: new Date().toISOString(),
      user_id: user.id, profiles: { username: profile?.username, role: profile?.role, avatar_url: profile?.avatar_url }
    }
    setMessages(prev => [...prev, optimistic])
    setInput('')
    await supabase.from('community_messages').insert({ room, content: input.trim(), user_id: user.id })
  }

  function formatTime(ts) {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div style={{ height: '100vh', background: '#fdf4f8', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', marginTop: '64px' }}>

        {/* Sidebar */}
        <div className="gd-community-sidebar" style={{ width: '240px', minWidth: '240px', background: '#ffffff', borderRight: '1px solid #e8b0cc', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1.25rem', borderBottom: '1px solid #e8b0cc' }}>
            <h2 style={{ fontWeight: '900', fontSize: '1rem', color: '#1a0d16' }}>Community</h2>
            <p style={{ color: '#7a4060', fontSize: '0.75rem', marginTop: '0.2rem' }}>Public chat rooms</p>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
            {ROOMS.map(r => (
              <button key={r.id} onClick={() => setRoom(r.id)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%', padding: '0.75rem 1rem', borderRadius: '0.625rem', border: 'none', cursor: 'pointer', background: room === r.id ? 'rgba(236,72,153,0.12)' : 'transparent', marginBottom: '0.25rem', transition: 'background 0.15s', textAlign: 'left' }}>
                <span style={{ fontWeight: '700', fontSize: '0.85rem', color: room === r.id ? '#be185d' : '#1a0d16' }}>{r.label}</span>
                <span style={{ fontSize: '0.72rem', color: '#7a4060', marginTop: '0.15rem' }}>{r.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Mobile room selector */}
          <div className="gd-community-mobile-rooms" style={{ display: 'none', overflowX: 'auto', padding: '0.625rem 1rem', gap: '0.5rem', borderBottom: '1px solid #e8b0cc', background: '#ffffff' }}>
            {ROOMS.map(r => (
              <button key={r.id} onClick={() => setRoom(r.id)}
                style={{ whiteSpace: 'nowrap', padding: '0.4rem 0.875rem', borderRadius: '9999px', border: `1px solid ${room === r.id ? '#ec4899' : '#e8b0cc'}`, background: room === r.id ? 'rgba(236,72,153,0.15)' : 'transparent', color: room === r.id ? '#be185d' : '#7a4060', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', flexShrink: 0 }}>
                {r.label}
              </button>
            ))}
          </div>
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e8b0cc', background: '#ffffff' }}>
            <h3 style={{ fontWeight: '800', fontSize: '1rem', color: '#1a0d16' }}>{ROOMS.find(r => r.id === room)?.label}</h3>
            <p style={{ color: '#7a4060', fontSize: '0.75rem' }}>{ROOMS.find(r => r.id === room)?.desc}</p>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {messages.length === 0 && (
              <div style={{ textAlign: 'center', color: '#7a4060', padding: '3rem', fontSize: '0.875rem' }}>
                No messages yet — be the first to say something! 👋
              </div>
            )}
            {messages.map((msg, i) => {
              const isMe = msg.user_id === user?.id
              const p = msg.profiles
              return (
                <div key={msg.id || i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#fce8f1', border: '1px solid #e8b0cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0, overflow: 'hidden' }}>
                    {p?.avatar_url ? <img src={p.avatar_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : ROLE_EMOJI[p?.role] || '👤'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: '800', fontSize: '0.875rem', color: isMe ? '#ec4899' : '#1a0d16' }}>{p?.username || 'Unknown'}</span>
                      <span style={{ fontSize: '0.7rem', color: '#7a4060' }}>{ROLE_EMOJI[p?.role]}</span>
                      <span style={{ fontSize: '0.7rem', color: '#7a4060' }}>{formatTime(msg.created_at)}</span>
                    </div>
                    <div style={{ background: isMe ? 'rgba(236,72,153,0.1)' : '#f5e8f0', border: `1px solid ${isMe ? 'rgba(236,72,153,0.25)' : '#e8b0cc'}`, borderRadius: '0 0.75rem 0.75rem 0.75rem', padding: '0.6rem 0.875rem', fontSize: '0.875rem', lineHeight: '1.55', color: '#1a0d16', display: 'inline-block', maxWidth: '80%' }}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              )
            })}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={sendMessage} style={{ padding: '1rem 1.5rem', borderTop: '1px solid #e8b0cc', display: 'flex', gap: '0.75rem', background: '#ffffff' }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              placeholder={`Message ${ROOMS.find(r => r.id === room)?.label}...`}
              style={{ flex: 1, background: '#fdf4f8', border: '1px solid #e8b0cc', borderRadius: '0.625rem', padding: '0.7rem 1rem', color: '#1a0d16', fontSize: '0.9rem', outline: 'none' }} />
            <button type="submit"
              style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.625rem', padding: '0.7rem 1.25rem', fontWeight: '700', cursor: 'pointer', fontSize: '0.875rem' }}>
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
