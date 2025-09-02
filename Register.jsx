import React, { useState } from 'react'
import api from '../lib/api'

export default function Register() {
  const [form, setForm] = useState({
    email:'', password:'', first_name:'', last_name:'',
    university_name:'', gender:'Male', year_joined:new Date().getFullYear()
  })
  const [msg, setMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('api/register', form)
      localStorage.setItem('token', data.token)
      setMsg('Registered! Token stored. Go to Teachers.')
    } catch (err) {
      setMsg(err?.response?.data?.messages?.error || err.message)
    }
  }

  return (
    <div>
      <h3>Register (creates user + teacher in one API)</h3>
      <form onSubmit={onSubmit} style={{display:'grid',gap:8, maxWidth:480}}>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        <div style={{display:'flex', gap:8}}>
          <input placeholder="First name" value={form.first_name} onChange={e=>setForm({...form, first_name:e.target.value})} required />
          <input placeholder="Last name" value={form.last_name} onChange={e=>setForm({...form, last_name:e.target.value})} required />
        </div>
        <input placeholder="University name" value={form.university_name} onChange={e=>setForm({...form, university_name:e.target.value})} required />
        <div style={{display:'flex', gap:8}}>
          <select value={form.gender} onChange={e=>setForm({...form, gender:e.target.value})}>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <input placeholder="Year joined" type="number" value={form.year_joined} onChange={e=>setForm({...form, year_joined:e.target.value})} required />
        </div>
        <button type="submit">Register</button>
      </form>
      {msg && <p style={{marginTop:8}}>{msg}</p>}
    </div>
  )
}
