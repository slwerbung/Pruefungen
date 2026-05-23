import { useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import AdminPanel from './components/AdminPanel'
import { groups, students, examiners, criteria } from './data/mockData'

export default function App() {
  const [selectedStudent, setSelectedStudent] = useState('1')
  const [selectedExaminer, setSelectedExaminer] = useState('glaser')
  const [phase, setPhase] = useState('entwurf')
  const [showAdmin, setShowAdmin] = useState(false)
  const [scores, setScores] = useState({})

  const currentStudent = students.find(s=>s.id===selectedStudent)

  const updateScore = (criterionId, value) => {
    setScores(prev => ({
      ...prev,
      [selectedStudent]: {
        ...prev[selectedStudent],
        [selectedExaminer]: {
          ...prev?.[selectedStudent]?.[selectedExaminer],
          [criterionId]: Number(value),
        }
      }
    }))
  }

  const calculateAverage = (studentId) => {
    let total = 0

    examiners.forEach(examiner => {
      const examinerScores = scores?.[studentId]?.[examiner.id] || {}

      Object.entries(examinerScores).forEach(([id, value]) => {
        const all = [...criteria.entwurf, ...criteria.ausfuehrung]
        const criterion = all.find(c=>c.id===id)

        if(criterion){
          total += value * criterion.weight
        }
      })
    })

    return total / 387
  }

  const average = useMemo(
    ()=>calculateAverage(selectedStudent),
    [scores, selectedStudent]
  )

  return (
    <div className="min-h-screen flex bg-slate-950 text-white">
      <Sidebar
        groups={groups}
        students={students}
        selectedStudent={selectedStudent}
        setSelectedStudent={setSelectedStudent}
        calculateAverage={calculateAverage}
      />

      <main className="flex-1 p-6 overflow-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-4xl font-black">{currentStudent?.name}</h2>
            <p className="text-slate-400 mt-2">
              Schwerpunkt {currentStudent?.specialization}
            </p>
          </div>

          <button
            onClick={()=>setShowAdmin(!showAdmin)}
            className="bg-white text-slate-900 px-4 py-3 rounded-2xl font-semibold"
          >
            Adminbereich
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={()=>setPhase('entwurf')}
            className={`px-4 py-3 rounded-xl ${
              phase==='entwurf'
                ? 'bg-white text-slate-900'
                : 'bg-slate-800'
            }`}
          >
            Entwurf
          </button>

          <button
            onClick={()=>setPhase('ausfuehrung')}
            className={`px-4 py-3 rounded-xl ${
              phase==='ausfuehrung'
                ? 'bg-white text-slate-900'
                : 'bg-slate-800'
            }`}
          >
            Ausführung
          </button>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {examiners.map(examiner=>(
            <button
              key={examiner.id}
              onClick={()=>setSelectedExaminer(examiner.id)}
              className={`px-4 py-3 rounded-xl border ${
                selectedExaminer===examiner.id
                  ? 'bg-emerald-500 border-emerald-500'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              {examiner.name}
            </button>
          ))}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
          {criteria[phase].map(criterion=>(
            <div
              key={criterion.id}
              className="grid grid-cols-3 p-4 border-b border-slate-800 items-center"
            >
              <div>
                <div className="font-semibold">{criterion.name}</div>
              </div>

              <div className="text-center text-slate-400">
                Gewichtung {criterion.weight}
              </div>

              <div className="flex justify-end">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={scores?.[selectedStudent]?.[selectedExaminer]?.[criterion.id] || ''}
                  onChange={(e)=>updateScore(criterion.id, e.target.value)}
                  className="w-24 rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <div className="text-slate-400 mb-2">
            Finale Durchschnittsnote
          </div>

          <div className="text-6xl font-black">
            {average.toFixed(1)}
          </div>
        </div>

        {showAdmin && (
          <AdminPanel
            criteria={criteria}
            groups={groups}
            students={students}
          />
        )}
      </main>
    </div>
  )
}