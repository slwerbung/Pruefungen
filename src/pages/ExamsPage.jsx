import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function ExamsPage(){
  const [exams,setExams] = useState([])

  useEffect(()=>{
    load()
  },[])

  async function load(){
    if(!supabase) return

    const { data } = await supabase
      .from('exams')
      .select('*')
      .order('year',{ascending:false})

    setExams(data || [])
  }

  return (
    <div style={{padding:30}}>
      <h1 style={{fontSize:42,fontWeight:900}}>
        Prüfungsjahre
      </h1>

      <div style={{marginTop:20,display:'grid',gap:12}}>
        {exams.map(exam=>(
          <div
            key={exam.id}
            style={{
              background:'#0f172a',
              border:'1px solid #1e293b',
              padding:20,
              borderRadius:20
            }}
          >
            <div style={{fontWeight:'bold'}}>
              {exam.title}
            </div>

            <div style={{opacity:.7}}>
              {exam.season} {exam.year}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}