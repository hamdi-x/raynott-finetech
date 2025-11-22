// frontend/src/routes/Login.jsx
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api' // <- uses VITE_API_BASE_URL or localhost fallback

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      if (res?.data?.token) {
        localStorage.setItem('raynott_token', res.data.token)
      }
      if (res?.data?.user) {
        onLogin?.(res.data.user)
        localStorage.setItem('raynott_user', JSON.stringify(res.data.user))
      }
      nav('/')
    } catch (error) {
      // Prefer server message, fallback to generic
      const msg = error?.response?.data?.error || error?.message || 'Login failed'
      setErr(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login to Raynott</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-2 border rounded"
          type="email"
          required
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          className="w-full p-2 border rounded"
          required
        />
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button
          type="submit"
          disabled={loading}
          className={`w-full p-2 rounded ${loading ? 'bg-slate-400' : 'bg-sky-600 text-white'}`}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <div className="mt-3 text-sm">
        Don't have an account? <Link to="/register" className="text-sky-600">Register</Link>
      </div>
    </div>
  )
}
