import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function StudentsAdmin(){
  const [name,setName] = useState('')
  const [specialization,setSpecialization] = useState('DGA')

  async function createStudent(){
    if(!supabase) return

    await supabase.from('students').insert({
      name,
      specialization
    })

    setName('')
    alert('Prüfling erstellt')
  }

  return (
    <div style={card}>
      <h2>Prüflingsverwaltung</h2>

      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        <input
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="Name"
          style={input}
        />

        <select
          value={specialization}
          onChange={(e)=>setSpecialization(e.target.value)}
          style={input}
        >
          <option>DGA</option>
          <option>TME</option>
        </select>

        <button onClick={createStudent} style={button}>
          Prüfling anlegen
        </button>
      </div>
    </div>
  )
}

const card = {
  background:'#0f172a',
  border:'1px solid #1e293b',
  padding:24,
  borderRadius:24
}

const input = {
  padding:12,
  borderRadius:12
}

const button = {
  padding:'12px 18px',
  borderRadius:12,
  border:0,
  fontWeight:'bold'
}