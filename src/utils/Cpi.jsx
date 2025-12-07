import { useEffect, useState } from "react"
import Card from "../components/Card"
function Cpi() {
  const [gpa,setgpa] = useState()
  

  const [sem,setsem] = useState(1)
  const [prev,setprev] = useState(0)
  const [cpi,setcpi] = useState()

  const [cards,setcards] = useState([
    {id:1, credits : 6 , grade: 'AS'} ,
    {id:2, credits : 6 , grade: 'AS'},
    {id:3, credits : 6 , grade: 'AS'},
    {id:4, credits : 6 , grade: 'AS'},
    {id:5, credits : 6 , grade: 'AS'},
    {id:6, credits : 6 , grade: 'AS'},
    {id:7, credits : 0 , grade: 'AS'},
    {id:8, credits : 0 , grade: 'AS'}
  ])

  const gradePoints = {
    AS: 10,
    AA: 10,
    AB: 9,
    BB: 8,
    BC: 7,
    CC: 6,
    CD: 5,
    DD: 4,
    F: 0,
  };

  const updates = (id , obj)=>{
    setcards(prev => 
      prev.map(c => c.id === id ? {...c,...obj} : c)
    )
  }
  useEffect(()=>{
   const total = cards.reduce((acc, c) => acc + Number(c.credits || 0), 0);

    const weightedTotal = cards.reduce((acc,c) => acc + Number(c.credits*gradePoints[c.grade]) , 0)
    const curr = (weightedTotal/total).toFixed(2)
    setgpa(curr)


    const num = (Number(prev*(sem-1)) + Number(curr)).toFixed(2)

    setcpi( Number(num/sem).toFixed(2) )
  },[cards,prev,sem])

  return (
    <div className="min-h-screen flex bg-slate-900">
  <div className="flex-1 px-10 py-10 bg-slate-100">
  
  <h2 className="text-2xl font-bold mb-6 text-slate-700">
    Your Courses
  </h2>
  <p className="text-xs text-slate-500 mb-6">
  * If you have less than 8 courses, set the remaining course credits to <strong>0</strong>
</p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 place-items-center">



    {cards.map((c) => (
      <Card
        key={c.id}
        coursenum={c.id}
        course={c}
        onparamchange={updates}
      />
    ))}
  </div>
</div>

{/* RIGHT PANEL */}
<div className="w-full max-w-md px-8 py-8 bg-slate-900 text-white 
                flex flex-col gap-6 border-l border-slate-800">

  {/* Header */}
  <div className="space-y-1">
    <h1 className="text-3xl font-bold leading-tight">Course Tracker</h1>
    <p className="text-xs text-slate-400">
      Edit courses on the left and view GPA / CPI here.
    </p>
  </div>

  {/* GPA (smaller height) */}
  <div className="rounded-2xl bg-slate-800/90 px-5 py-4 shadow-lg space-y-1">
    <p className="text-xs text-slate-400">Current GPA</p>
    <p className="text-3xl font-semibold leading-tight">{gpa}</p>
  </div>

  {/* Prev CPI + Semester side-by-side to save vertical space */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {/* Previous CPI */}
    <div className="rounded-2xl bg-slate-800/90 px-4 py-3 shadow-md space-y-2">
      <p className="text-xs text-slate-400">Previous CPI</p>
      <input
        type="number"
        step="0.01"
        value={prev}
        placeholder="Enter CPI"
        className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700
                   outline-none focus:outline-none focus:ring-2 focus:ring-indigo-500
                   text-sm"
         onChange={(e)=>{setprev(e.target.value)}}
      />
    </div>

    {/* Current Semester */}
    <div className="rounded-2xl bg-slate-800/90 px-4 py-3 shadow-md space-y-2">
      <p className="text-xs text-slate-400">Current Semester</p>
      <select
      value={sem}
        className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700
                   outline-none focus:outline-none focus:ring-2 focus:ring-indigo-500
                   text-sm"
         onChange={(e)=>{setsem(e.target.value)}}
      >
        {[1,2,3,4,5,6,7,8].map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  </div>

  {/* Updated CPI */}
  <div className="rounded-2xl bg-slate-800/90 px-5 py-4 shadow-lg space-y-1">
    <p className="text-xs text-slate-400">Current CPI</p>
    <p className="text-2xl font-semibold leading-tight">{cpi}</p>
  </div>
</div>
    </div>
  )
}

export default Cpi
