import ScoreMatrix from '../features/scores/ScoreMatrix'

export default function DashboardPage(){
  return (
    <div style={{padding:30}}>
      <h1 style={{fontSize:42,fontWeight:900}}>
        Live Bewertung
      </h1>

      <ScoreMatrix />
    </div>
  )
}