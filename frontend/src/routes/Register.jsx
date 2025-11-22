import React, {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register({onRegister}){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault(); setErr('')
    try{
      const res = await axios.post('http://localhost:5000/api/auth/register',{name,email,password})
      localStorage.setItem('raynott_token', res.data.token)
      onRegister(res.data.user)
      nav('/')
    }catch(err){ setErr(err.response?.data?.error || 'Register failed') }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create an account</h2>
      <form onSubmit={submit} className="space-y-4">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full p-2 border rounded" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-2 border rounded" />
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="w-full bg-sky-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  )
}
