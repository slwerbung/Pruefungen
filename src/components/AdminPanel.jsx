export default function AdminPanel({ criteria, groups, students }) {
 return (
  <div className="mt-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white">
    <h2 className="text-2xl font-bold mb-6">Adminbereich</h2>

    <div className="grid xl:grid-cols-3 gap-4">
      <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5">
        <h3 className="font-bold mb-4">Gruppen</h3>

        <div className="space-y-2">
          {groups.map(group=>(
            <div key={group.id} className="bg-slate-900 rounded-xl p-3 flex justify-between">
              <span>{group.name}</span>
              <span className="text-slate-400 text-sm">
                {students.filter(s=>s.group===group.id).length} Prüflinge
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5">
        <h3 className="font-bold mb-4">Techniken</h3>

        {[...criteria.entwurf, ...criteria.ausfuehrung].map(c=>(
          <div key={c.id} className="bg-slate-900 rounded-xl p-3 mb-2 flex justify-between">
            <span>{c.name}</span>
            <span className="text-slate-400 text-sm">{c.weight}</span>
          </div>
        ))}
      </div>

      <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5">
        <h3 className="font-bold mb-4">Backend</h3>

        <div className="space-y-2">
          <div className="bg-slate-900 rounded-xl p-3 flex justify-between">
            <span>Supabase</span>
            <span className="text-amber-400">Vorbereitet</span>
          </div>

          <div className="bg-slate-900 rounded-xl p-3 flex justify-between">
            <span>Realtime</span>
            <span className="text-amber-400">Geplant</span>
          </div>

          <div className="bg-slate-900 rounded-xl p-3 flex justify-between">
            <span>PDF Export</span>
            <span className="text-amber-400">Geplant</span>
          </div>
        </div>
      </div>
    </div>
  </div>
 )
}