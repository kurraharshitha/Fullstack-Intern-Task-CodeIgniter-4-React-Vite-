import React, { useState } from 'react'
import api from '../lib/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('api/login', { email, password })
      localStorage.setItem('token', data.token)
      setMsg('Logged in! Token stored. Go to Teachers.')
    } catch (err) {
      setMsg(err?.response?.data?.messages?.error || err.message)
    }
  }

  return (
    <div>
      <h3>Login</h3>
      <form onSubmit={onSubmit} style={{display:'grid',gap:8, maxWidth:360}}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      {msg && <p style={{marginTop:8}}>{msg}</p>}
    </div>
  )
}
