import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Teachers from './pages/Teachers.jsx'

function AppLayout() {
  const token = localStorage.getItem('token')
  return (
    <div style={{fontFamily:'sans-serif', maxWidth: 960, margin: '0 auto', padding: 24}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:24}}>
        <h2>Intern Task – Auth & Teachers</h2>
        <nav style={{display:'flex', gap:12}}>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
          <Link to="/teachers">Teachers</Link>
          {token && <button onClick={()=>{localStorage.removeItem('token'); location.href='/login'}}>Logout</button>}
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/teachers" element={<Teachers />} />
      </Routes>
      <footer style={{marginTop:24, fontSize:12, opacity:0.7}}>Built with React + Vite</footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppLayout />
  </BrowserRouter>
)
