
import { useState } from 'react'
import { groups, students, examiners, criteria } from './data/mock'

export default function App() {
  const [selectedStudent, setSelectedStudent] = useState('1')
  const [selectedExaminer, setSelectedExaminer] = useState('glaser')
  const [phase, setPhase] = useState('entwurf')
  const [showAdmin, setShowAdmin] = useState(false)
  const [scores, setScores] = useState({})

  const currentStudent = students.find(s => s.id === selectedStudent)

  function updateScore(id, value) {
    setScores(prev => ({
      ...prev,
      [selectedStudent]: {
        ...prev[selectedStudent],
        [selectedExaminer]: {
          ...prev?.[selectedStudent]?.[selectedExaminer],
          [id]: Number(value)
        }
      }
    }))
  }

  function average(studentId) {
    let total = 0

    Object.values(scores?.[studentId] || {}).forEach(examinerScores => {
      Object.entries(examinerScores).forEach(([id, value]) => {
        const all = [...criteria.entwurf, ...criteria.ausfuehrung]
        const criterion = all.find(c => c.id === id)
        if (criterion) {
          total += Number(value) * Number(criterion.weight)
        }
      })
    })

    return total / 387
  }

  return (
    <div style={{display:'flex',minHeight:'100vh',background:'#020617',color:'white',fontFamily:'Arial'}}>
      <aside style={{width:320,padding:20,borderRight:'1px solid #1e293b',overflow:'auto'}}>
        <h1 style={{fontSize:42,fontWeight:900,margin:0}}>ExamFlow</h1>
        <div style={{color:'#94a3b8',marginBottom:30}}>
          Gesellenprüfung Sommer 2026
        </div>

        {groups.map(group => (
          <div key={group.id} style={{marginBottom:30}}>
            <div style={{marginBottom:10,fontWeight:'bold',color:'#94a3b8'}}>
              {group.name}
            </div>

            {students.filter(s => s.group === group.id).map(student => (
              <button
                key={student.id}
                onClick={() => setSelectedStudent(student.id)}
                style={{
                  width:'100%',
                  padding:16,
                  marginBottom:10,
                  borderRadius:16,
                  border:'1px solid #334155',
                  background:selectedStudent === student.id ? 'white' : '#0f172a',
                  color:selectedStudent === student.id ? '#020617' : 'white',
                  textAlign:'left'
                }}
              >
                <div style={{fontWeight:'bold'}}>{student.name}</div>
                <div style={{opacity:.7}}>
                  {student.specialization} · {average(student.id).toFixed(1)}
                </div>
              </button>
            ))}
          </div>
        ))}
      </aside>

      <main style={{flex:1,padding:30}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <h2 style={{fontSize:42,fontWeight:900,margin:0}}>
              {currentStudent?.name}
            </h2>

            <div style={{marginTop:10,color:'#94a3b8'}}>
              Schwerpunkt {currentStudent?.specialization}
            </div>
          </div>

          <button
            onClick={() => setShowAdmin(!showAdmin)}
            style={{
              padding:'14px 20px',
              borderRadius:16,
              border:0,
              fontWeight:'bold'
            }}
          >
            Adminbereich
          </button>
        </div>

        <div style={{display:'flex',gap:10,marginTop:30}}>
          <button onClick={() => setPhase('entwurf')} style={{padding:12,borderRadius:12}}>
            Entwurf
          </button>

          <button onClick={() => setPhase('ausfuehrung')} style={{padding:12,borderRadius:12}}>
            Ausführung
          </button>
        </div>

        <div style={{display:'flex',gap:10,marginTop:20,flexWrap:'wrap'}}>
          {examiners.map(examiner => (
            <button
              key={examiner.id}
              onClick={() => setSelectedExaminer(examiner.id)}
              style={{
                padding:'12px 16px',
                borderRadius:12,
                border:'1px solid #334155',
                background:selectedExaminer === examiner.id ? '#10b981' : '#0f172a',
                color:'white'
              }}
            >
              {examiner.name}
            </button>
          ))}
        </div>

        <div style={{marginTop:30,border:'1px solid #1e293b',borderRadius:24,overflow:'hidden'}}>
          {criteria[phase].map(criterion => (
            <div
              key={criterion.id}
              style={{
                display:'grid',
                gridTemplateColumns:'1fr 140px 120px',
                padding:20,
                borderBottom:'1px solid #1e293b',
                alignItems:'center',
                background:'#0f172a'
              }}
            >
              <div>{criterion.name}</div>

              <div style={{textAlign:'center',color:'#94a3b8'}}>
                Gewichtung {criterion.weight}
              </div>

              <div style={{display:'flex',justifyContent:'flex-end'}}>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={scores?.[selectedStudent]?.[selectedExaminer]?.[criterion.id] || ''}
                  onChange={(e) => updateScore(criterion.id, e.target.value)}
                  style={{
                    width:80,
                    padding:10,
                    borderRadius:12,
                    border:'1px solid #334155',
                    background:'#020617',
                    color:'white'
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop:30,
          background:'#0f172a',
          border:'1px solid #1e293b',
          borderRadius:24,
          padding:30
        }}>
          <div style={{color:'#94a3b8'}}>Finale Durchschnittsnote</div>
          <div style={{fontSize:60,fontWeight:900}}>
            {average(selectedStudent).toFixed(2)}
          </div>
        </div>

        {showAdmin && (
          <div style={{
            marginTop:30,
            background:'#0f172a',
            border:'1px solid #1e293b',
            borderRadius:24,
            padding:30
          }}>
            <h3>Adminbereich</h3>

            <div style={{lineHeight:2}}>
              • Gruppenverwaltung vorbereitet<br/>
              • Supabase vorbereitet<br/>
              • Prüfungsjahre vorbereitet<br/>
              • Dynamische Techniken vorbereitet<br/>
              • CRUD-Struktur vorbereitet
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
