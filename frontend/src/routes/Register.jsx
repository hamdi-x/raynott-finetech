// frontend/src/routes/Register.jsx
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'   // <--- uses VITE_API_BASE_URL or localhost

export default function Register({ onRegister }) {
  const [name, setName] = useState('')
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
      const res = await api.post('/auth/register', { name, email, password })

      if (res?.data?.token) {
        localStorage.setItem('raynott_token', res.data.token)
      }

      if (res?.data?.user) {
        onRegister?.(res.data.user)
        localStorage.setItem('raynott_user', JSON.stringify(res.data.user))
      }

      nav('/')
    } catch (error) {
      const msg = error?.response?.data?.error || 'Register failed'
      setErr(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create an account</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className="w-full p-2 border rounded"
          required
        />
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
          className={`w-full p-2 rounded ${
            loading ? 'bg-slate-400' : 'bg-sky-600 text-white'
          }`}
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <div className="mt-3 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-sky-600">
          Login
        </Link>
      </div>
    </div>
  )
}
