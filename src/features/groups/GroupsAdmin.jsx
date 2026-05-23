import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function GroupsAdmin(){
  const [name,setName] = useState('')

  async function createGroup(){
    if(!supabase) return

    await supabase.from('groups').insert({
      name
    })

    setName('')
    alert('Gruppe erstellt')
  }

  return (
    <div style={card}>
      <h2>Gruppenverwaltung</h2>

      <div style={{display:'flex',gap:10}}>
        <input
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="Gruppenname"
          style={input}
        />

        <button onClick={createGroup} style={button}>
          Gruppe hinzufügen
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
  borderRadius:12,
  width:300
}

const button = {
  padding:'12px 18px',
  borderRadius:12,
  border:0,
  fontWeight:'bold'
}