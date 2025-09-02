import React, { useEffect, useState } from 'react'
import api from '../lib/api'

export default function Teachers() {
  const [rows, setRows] = useState([])
  const [msg, setMsg] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('api/teachers')
        setRows(data.data || [])
      } catch (err) {
        setMsg(err?.response?.data?.messages?.error || err.message)
      }
    })()
  }, [])

  return (
    <div>
      <h3>Teachers (Protected)</h3>
      {msg && <p>{msg}</p>}
      <div style={{overflowX:'auto'}}>
        <table border="1" cellPadding="6" style={{borderCollapse:'collapse', minWidth:700}}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Email</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>University</th>
              <th>Gender</th>
              <th>Year Joined</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.email}</td>
                <td>{r.first_name}</td>
                <td>{r.last_name}</td>
                <td>{r.university_name}</td>
                <td>{r.gender}</td>
                <td>{r.year_joined}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan="7">No data yet. Register a user first.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
