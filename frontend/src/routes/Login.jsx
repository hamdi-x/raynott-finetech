import React, {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Login({onLogin}){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault(); setErr('')
    try{
      const res = await axios.post('http://localhost:5000/api/auth/login',{email,password})
      localStorage.setItem('raynott_token', res.data.token)
      onLogin(res.data.user)
      nav('/')
    }catch(err){ setErr(err.response?.data?.error || 'Login failed') }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login to Raynott</h2>
      <form onSubmit={submit} className="space-y-4">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-2 border rounded" />
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="w-full bg-sky-600 text-white p-2 rounded">Login</button>
      </form>
      <div className="mt-3 text-sm">Don't have an account? <a href="/register" className="text-sky-600">Register</a></div>
    </div>
  )
}
