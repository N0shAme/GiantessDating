import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const ROLE_EMOJI = { Giantess: '👑', Tiny: '🫦', Switch: '😈' }

export default function Messages() {
  const { user } = useAuth()
  const [conversations, setConversations] = useState([])
  const [activeUser, setActiveUser] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const bottomRef = useRef(null)

  useEffect(() => { fetchConversations() }, [])

  useEffect(() => {
    if (!activeUser) return
    fetchMessages(activeUser.id)

    const channel = supabase
      .channel(`messages-${user.id}-${activeUser.id}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'messages',
        filter: `to_user=eq.${user.id}`,
      }, payload => {
        if (payload.new.from_user === activeUser.id) {
          setMessages(prev => [...prev, payload.new])
        }
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [activeUser])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function fetchConversations() {
    const { data: sent } = await supabase.from('messages').select('to_user').eq('from_user', user.id)
    const { data: received } = await supabase.from('messages').select('from_user').eq('to_user', user.id)
    const ids = new Set([
      ...(sent || []).map(m => m.to_user),
      ...(received || []).map(m => m.from_user),
    ])
    if (ids.size === 0) { setLoading(false); return }
    const { data: profiles } = await supabase.from('profiles').select('*').in('id', [...ids])
    setConversations(profiles || [])
    if (profiles?.length) setActiveUser(profiles[0])
    setLoading(false)
  }

  async function fetchMessages(otherUserId) {
    const { data } = await supabase
      .from('messages')
      .select('*')
      .or(`and(from_user.eq.${user.id},to_user.eq.${otherUserId}),and(from_user.eq.${otherUserId},to_user.eq.${user.id})`)
      .order('created_at', { ascending: true })
    setMessages(data || [])
  }

  async function sendMessage(e) {
    e.preventDefault()
    if (!input.trim() || !activeUser) return
    const msg = { from_user: user.id, to_user: activeUser.id, content: input.trim() }
    setMessages(prev => [...prev, { ...msg, id: Date.now(), created_at: new Date().toISOString() }])
    setInput('')
    await supabase.from('messages').insert(msg)
  }

  function formatTime(ts) {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div style={{ height: '100vh', background: '#fdf4f8', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', marginTop: '64px' }}>

        {/* Sidebar */}
        <div style={{ width: '300px', minWidth: '300px', background: '#ffffff', borderRight: '1px solid #e8b0cc', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1.25rem', borderBottom: '1px solid #e8b0cc' }}>
            <h2 style={{ fontWeight: '800', fontSize: '1.1rem' }}>Messages</h2>
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {loading && <p style={{ padding: '1rem', color: '#7a4060', fontSize: '0.85rem' }}>Loading...</p>}
            {!loading && conversations.length === 0 && (
              <div style={{ padding: '2rem 1.25rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>💬</div>
                <p style={{ color: '#1a0d16', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.5rem' }}>No conversations yet</p>
                <p style={{ color: '#7a4060', fontSize: '0.8rem', lineHeight: '1.55', marginBottom: '1rem' }}>Like profiles and start chatting when you match!</p>
                <Link to="/browse" style={{ display: 'inline-block', background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', textDecoration: 'none', padding: '0.6rem 1.25rem', borderRadius: '9999px', fontWeight: '700', fontSize: '0.82rem' }}>
                  Browse Profiles
                </Link>
              </div>
            )}
            {conversations.map(conv => (
              <button key={conv.id} onClick={() => setActiveUser(conv)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', padding: '1rem 1.25rem', background: activeUser?.id === conv.id ? '#fce8f1' : 'transparent', border: 'none', borderBottom: '1px solid #fce8f1', cursor: 'pointer', borderLeft: activeUser?.id === conv.id ? '2px solid #ec4899' : '2px solid transparent', transition: 'background 0.15s' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#fce8f1', border: '1px solid #e8b0cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                  {conv.avatar_url ? <img src={conv.avatar_url} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : ROLE_EMOJI[conv.role]}
                </div>
                <div style={{ flex: 1, textAlign: 'left', minWidth: 0 }}>
                  <span style={{ fontWeight: '700', fontSize: '0.875rem', color: '#1a0d16' }}>{conv.username}</span>
                  <p style={{ color: '#7a4060', fontSize: '0.78rem', marginTop: '0.1rem' }}>{ROLE_EMOJI[conv.role]} {conv.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        {activeUser ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e8b0cc', background: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fce8f1', border: '1px solid #e8b0cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>
                {activeUser.avatar_url ? <img src={activeUser.avatar_url} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : ROLE_EMOJI[activeUser.role]}
              </div>
              <div>
                <p style={{ fontWeight: '700', fontSize: '0.95rem' }}>{activeUser.username}</p>
                <p style={{ color: '#7a4060', fontSize: '0.75rem' }}>{ROLE_EMOJI[activeUser.role]} {activeUser.role}</p>
              </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {messages.map((msg, i) => {
                const isMe = msg.from_user === user.id
                return (
                  <div key={msg.id || i} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                    {!isMe && (
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#fce8f1', border: '1px solid #e8b0cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', marginRight: '0.5rem', alignSelf: 'flex-end', flexShrink: 0 }}>
                        {activeUser.avatar_url ? <img src={activeUser.avatar_url} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : ROLE_EMOJI[activeUser.role]}
                      </div>
                    )}
                    <div style={{ maxWidth: '65%' }}>
                      <div style={{ background: isMe ? 'linear-gradient(135deg, #ec4899, #be185d)' : '#fce8f1', border: isMe ? 'none' : '1px solid #e8b0cc', borderRadius: isMe ? '1rem 1rem 0.25rem 1rem' : '1rem 1rem 1rem 0.25rem', padding: '0.65rem 1rem', fontSize: '0.875rem', lineHeight: '1.5', color: isMe ? 'white' : '#1a0d16' }}>
                        {msg.content}
                      </div>
                      <p style={{ fontSize: '0.7rem', color: '#6b2d4a', marginTop: '0.3rem', textAlign: isMe ? 'right' : 'left' }}>{formatTime(msg.created_at)}</p>
                    </div>
                  </div>
                )
              })}
              <div ref={bottomRef} />
            </div>

            <form onSubmit={sendMessage} style={{ padding: '1rem 1.5rem', borderTop: '1px solid #e8b0cc', display: 'flex', gap: '0.75rem', background: '#ffffff' }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                placeholder={`Message ${activeUser.username}...`}
                style={{ flex: 1, background: '#fdf4f8', border: '1px solid #e8b0cc', borderRadius: '0.625rem', padding: '0.7rem 1rem', color: '#1a0d16', fontSize: '0.9rem', outline: 'none' }} />
              <button type="submit"
                style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)', color: 'white', border: 'none', borderRadius: '0.625rem', padding: '0.7rem 1.25rem', fontWeight: '700', cursor: 'pointer', fontSize: '0.875rem' }}>
                Send
              </button>
            </form>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7a4060', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '3rem' }}>💬</div>
            <p style={{ fontWeight: '700' }}>Select a conversation</p>
          </div>
        )}
      </div>
    </div>
  )
}
