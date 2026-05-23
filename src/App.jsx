import { Routes, Route, Link } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import AdminPage from './pages/AdminPage'
import ExamsPage from './pages/ExamsPage'

export default function App() {
  return (
    <div style={{minHeight:'100vh',background:'#020617',color:'white',fontFamily:'Arial'}}>
      <nav style={{
        display:'flex',
        gap:12,
        padding:20,
        borderBottom:'1px solid #1e293b',
        background:'#0f172a'
      }}>
        <Link to="/" style={linkStyle}>Dashboard</Link>
        <Link to="/admin" style={linkStyle}>Admin</Link>
        <Link to="/exams" style={linkStyle}>Prüfungen</Link>
      </nav>

      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/exams" element={<ExamsPage />} />
      </Routes>
    </div>
  )
}

const linkStyle = {
  color:'white',
  textDecoration:'none',
  padding:'10px 14px',
  border:'1px solid #334155',
  borderRadius:12
}