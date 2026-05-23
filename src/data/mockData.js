export const groups = [
  { id:'g1', name:'Gruppe 1', color:'bg-blue-500' },
  { id:'g2', name:'Gruppe 2', color:'bg-purple-500' },
]

export const examiners = [
  { id:'glaser', name:'Herr Glaser' },
  { id:'armbruster', name:'Frau Armbruster' },
  { id:'layer', name:'Herr Layer' },
]

export const students = [
  { id:'1', name:'Bammert, Ronja', specialization:'DGA', group:'g1' },
  { id:'2', name:'Pitz, Sophie', specialization:'DGA', group:'g1' },
  { id:'3', name:'Pulsoni, Lorena', specialization:'DGA', group:'g1' },
  { id:'4', name:'Reis, Alissa', specialization:'DGA', group:'g1' },
  { id:'5', name:'Sommer, Arwen', specialization:'DGA', group:'g2' },
  { id:'6', name:'Buck, Cedric', specialization:'DGA', group:'g2' },
  { id:'7', name:'Wenig, Paul', specialization:'DGA', group:'g2' },
  { id:'8', name:'Ziegler, Luca', specialization:'TME', group:'g2' },
]

export const criteria = {
  entwurf: [
    { id:'scribbles', name:'Scribbles', weight:1 },
    { id:'logo', name:'Logo / Grafik', weight:4 },
    { id:'typo', name:'Typografie', weight:3 },
    { id:'foto', name:'Fotomontage', weight:1 },
    { id:'projekt', name:'Projektkompetenz', weight:6 },
  ],
  ausfuehrung: [
    { id:'eindruck', name:'Erster Eindruck', weight:37 },
    { id:'elektro', name:'Elektro', weight:16 },
    { id:'schwerpunkt', name:'Schwerpunkttechnik', weight:7 },
    { id:'transparent', name:'Leuchttransparentbau', weight:6 },
    { id:'lackieren', name:'Lackieren', weight:3 },
    { id:'dekupieren', name:'Dekupieren', weight:3 },
    { id:'folie', name:'Klebefolientechnik', weight:3 },
    { id:'wahl1', name:'Wahlpflichttechnik 1', weight:3 },
    { id:'wahl2', name:'Wahlpflichttechnik 2', weight:3 },
    { id:'wahl3', name:'Wahlpflichttechnik 3', weight:3 },
    { id:'fachgespraech', name:'Fachgespräch', weight:2.2 },
    { id:'mappe', name:'Präsentationsmappe', weight:0.8 },
  ]
}