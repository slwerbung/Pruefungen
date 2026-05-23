import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function ExamsAdmin(){
  const [year,setYear] = useState(2026)
  const [season,setSeason] = useState('Sommer')

  async function createExam(){
    if(!supabase){
      alert('Supabase ENV fehlt')
      return
    }

    await supabase.from('exams').insert({
      title:`${season} ${year}`,
      year,
      season
    })

    alert('Prüfung angelegt')
  }

  return (
    <div style={card}>
      <h2>Prüfungsverwaltung</h2>

      <div style={{display:'flex',gap:10}}>
        <input
          type="number"
          value={year}
          onChange={(e)=>setYear(e.target.value)}
          style={input}
        />

        <select
          value={season}
          onChange={(e)=>setSeason(e.target.value)}
          style={input}
        >
          <option>Sommer</option>
          <option>Winter</option>
        </select>

        <button onClick={createExam} style={button}>
          Prüfung anlegen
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