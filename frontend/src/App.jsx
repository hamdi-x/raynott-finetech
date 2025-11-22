import React, {useState, useEffect} from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Dashboard from './routes/Dashboard'
import Login from './routes/Login'
import Register from './routes/Register'
import Transactions from './routes/Transactions'
import Profile from './routes/Profile'
import Header from './components/Header'

export default function App(){
  const [user, setUser] = useState(()=> JSON.parse(localStorage.getItem('raynott_user')||'null'))
  const navigate = useNavigate();

  useEffect(()=>{
    if(!user) { const token = localStorage.getItem('raynott_token'); if(token) { /* keep token */ } }
  },[])

  function handleLogout(){
    localStorage.removeItem('raynott_token');
    localStorage.removeItem('raynott_user');
    setUser(null); navigate('/login');
  }

  return (
    <div className="min-h-screen">
      <Header user={user} onLogout={handleLogout} />
      <main className="p-6 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Dashboard user={user}/> } />
          <Route path="/login" element={<Login onLogin={u=>{setUser(u); localStorage.setItem('raynott_user', JSON.stringify(u))}}/>} />
          <Route path="/register" element={<Register onRegister={u=>{setUser(u); localStorage.setItem('raynott_user', JSON.stringify(u))}}/>} />
          <Route path="/transactions" element={<Transactions user={user}/> } />
          <Route path="/profile" element={<Profile user={user}/> } />
        </Routes>
      </main>
    </div>
  )
}
