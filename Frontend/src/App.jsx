import { useState } from 'react'
import { api } from './api'
import './App.css'


function App() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('login')

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const route = mode === 'login' ? '/auth/login' : '/auth/register'
      const payload = mode === 'login' ? { email: form.email, password: form.password } : form
      const { data } = await api.post(route, payload)
      setProfile(data.user)
      try { localStorage.setItem('user:email', data.user?.email || '') } catch {}
    } catch (err) {
      alert(err.response?.data?.message || 'Request failed')
    } finally { setLoading(false) }
  }

  const getProfile = async () => {
    try {
      const { data } = await api.get('/auth/profile', { params: { email: form.email } })
      setProfile(data)
      try { localStorage.setItem('user:email', data?.email || '') } catch {}
    } catch (err) { alert('Failed to fetch profile') }
  }

  return (
    <div className="container">
      <h1 style={{ color: 'var(--primary)' }}>MERN E-Commerce Starter</h1>
      <div className="row">
        <div className="col-6">
          <div className="card">
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <button className="btn" onClick={() => setMode('login')} disabled={mode==='login'}>Login</button>
              <button className="btn" onClick={() => setMode('register')} disabled={mode==='register'}>Register</button>
            </div>
            <form onSubmit={submit}>
              {mode === 'register' && (
                <div style={{ marginBottom: 12 }}>
                  <label>Name</label>
                  <input className="input" name="name" value={form.name} onChange={onChange} placeholder="John Doe" />
                </div>
              )}
              <div style={{ marginBottom: 12 }}>
                <label>Email</label>
                <input className="input" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>Password</label>
                <input type="password" className="input" name="password" value={form.password} onChange={onChange} placeholder="••••••" />
              </div>
              <button className="btn" disabled={loading}>{loading ? 'Please wait...' : (mode==='login' ? 'Login' : 'Create account')}</button>
            </form>
          </div>
        </div>
        <div className="col-6">
          <div className="card">
            <h3>Auth State</h3>
            <button className="btn" onClick={getProfile}>Fetch Profile</button>
            {profile && (
              <pre style={{ background: '#fff7f0', padding: 12, borderRadius: 8, overflow: 'auto' }}>{JSON.stringify(profile, null, 2)}</pre>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App