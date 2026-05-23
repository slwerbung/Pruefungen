export default function Sidebar({
 groups,
 students,
 selectedStudent,
 setSelectedStudent,
 calculateAverage
}){
 return (
  <aside className="w-80 border-r border-slate-800 bg-slate-950 p-4 overflow-auto">
   <div className="mb-6">
    <h1 className="text-4xl font-black text-white">ExamFlow</h1>
    <p className="text-slate-400 mt-2">Gesellenprüfung Sommer 2026</p>
   </div>

   {groups.map(group=>(
    <div key={group.id} className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-3 h-3 rounded-full ${group.color}`} />
        <span className="text-slate-400 uppercase text-xs font-bold">{group.name}</span>
      </div>

      <div className="space-y-2">
        {students.filter(s=>s.group===group.id).map(student=>(
          <button
            key={student.id}
            onClick={()=>setSelectedStudent(student.id)}
            className={`w-full text-left rounded-2xl p-4 border transition ${
              selectedStudent===student.id
                ? 'bg-white text-slate-900 border-white'
                : 'bg-slate-900 border-slate-800 text-white'
            }`}
          >
            <div className="font-semibold">{student.name}</div>
            <div className="text-sm opacity-70 mt-1">
              {student.specialization} · {calculateAverage(student.id).toFixed(1)} Punkte
            </div>
          </button>
        ))}
      </div>
    </div>
   ))}
  </aside>
 )
}