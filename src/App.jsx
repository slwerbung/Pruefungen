
import { useState } from 'react'

export default function App(){
 const [groups,setGroups] = useState([
  {id:1,name:'Gruppe 1'},
  {id:2,name:'Gruppe 2'}
 ])

 const [students,setStudents] = useState([
  {id:1,name:'Ronja Bammert',specialization:'DGA',groupId:1},
  {id:2,name:'Luca Ziegler',specialization:'TME',groupId:2}
 ])

 const [selectedStudent,setSelectedStudent] = useState(1)

 return (
  <div style={{display:'flex',minHeight:'100vh'}}>
   <aside style={{
    width:320,
    borderRight:'1px solid #1e293b',
    padding:20
   }}>
    <h1 style={{fontSize:40,fontWeight:900}}>
      ExamFlow
    </h1>

    {groups.map(group=>(
      <div key={group.id} style={{marginTop:30}}>
        <div style={{
          color:'#94a3b8',
          marginBottom:10,
          fontWeight:'bold'
        }}>
          {group.name}
        </div>

        {students
          .filter(s=>s.groupId===group.id)
          .map(student=>(
            <button
              key={student.id}
              onClick={()=>setSelectedStudent(student.id)}
              style={{
                width:'100%',
                padding:16,
                borderRadius:16,
                border:'1px solid #334155',
                background:selectedStudent===student.id
                  ? 'white'
                  : '#0f172a',
                color:selectedStudent===student.id
                  ? '#020617'
                  : 'white',
                textAlign:'left',
                marginBottom:10
              }}
            >
              <div style={{fontWeight:'bold'}}>
                {student.name}
              </div>

              <div style={{opacity:.7}}>
                {student.specialization}
              </div>
            </button>
          ))}
      </div>
    ))}
   </aside>

   <main style={{flex:1,padding:30}}>
    <h2 style={{fontSize:42,fontWeight:900}}>
      {students.find(s=>s.id===selectedStudent)?.name}
    </h2>

    <div style={{
      marginTop:30,
      background:'#0f172a',
      border:'1px solid #1e293b',
      borderRadius:24,
      padding:30
    }}>
      <div style={{fontSize:24,fontWeight:'bold'}}>
        Supabase Ready
      </div>

      <div style={{marginTop:20,lineHeight:1.8}}>
        • Gruppenverwaltung vorbereitet<br/>
        • Prüflinge vorbereitet<br/>
        • Bewertungsmatrix vorbereitet<br/>
        • Techniken vorbereitet<br/>
        • Supabase vorbereitet<br/>
        • CRUD Architektur vorbereitet
      </div>
    </div>
   </main>
  </div>
 )
}
