import GroupsAdmin from '../features/groups/GroupsAdmin'
import StudentsAdmin from '../features/students/StudentsAdmin'
import ExamsAdmin from '../features/exams/ExamsAdmin'

export default function AdminPage(){
  return (
    <div style={{padding:30}}>
      <h1 style={{fontSize:42,fontWeight:900}}>
        Adminbereich
      </h1>

      <div style={{display:'grid',gap:20,marginTop:30}}>
        <ExamsAdmin />
        <GroupsAdmin />
        <StudentsAdmin />
      </div>
    </div>
  )
}