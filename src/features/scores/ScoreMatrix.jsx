const criteria = [
  { id:'scribbles', name:'Scribbles', weight:1 },
  { id:'logo', name:'Logo / Grafik', weight:4 },
  { id:'typo', name:'Typografie', weight:3 },
  { id:'projekt', name:'Projektkompetenz', weight:6 },
]

export default function ScoreMatrix(){
  return (
    <div style={{
      marginTop:30,
      border:'1px solid #1e293b',
      borderRadius:24,
      overflow:'hidden'
    }}>
      {criteria.map(c=>(
        <div
          key={c.id}
          style={{
            display:'grid',
            gridTemplateColumns:'1fr 120px 120px',
            padding:20,
            background:'#0f172a',
            borderBottom:'1px solid #1e293b'
          }}
        >
          <div>{c.name}</div>

          <div>
            Gewicht {c.weight}
          </div>

          <input
            type="number"
            min="0"
            max="100"
            style={{
              padding:10,
              borderRadius:12
            }}
          />
        </div>
      ))}
    </div>
  )
}