import React, { useState } from 'react'

function Card({coursenum,course,onparamchange}) {

    const handleChange = (key,val)=>{
        onparamchange( coursenum , {[key]: val})     
    }

  return (
 <div
  className="max-w-xl w-full bg-white/80 backdrop-blur
             shadow-md rounded-xl overflow-hidden 
             border border-slate-100 
             hover:-translate-y-0.5 hover:shadow-xl
             transition-all duration-200"
>
  {/* Top accent bar */}
  <div className="h-1 bg-linear-to-r from-indigo-500 via-sky-500 to-emerald-400" />

  {/* Compact Content */}
  <div className="p-4 space-y-3">
    
    {/* Badge small */}
    <div className="flex items-center justify-between">
      <div
        className="inline-flex items-center gap-2 rounded-full 
                   bg-indigo-50 text-indigo-600 text-[11px] font-medium 
                   px-2 py-0.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
        {`Course No : ${coursenum}`}
      </div>

      <span className="text-[11px] text-slate-400">
        update
      </span>
    </div>

    {/* Title */}
    <h2 className="text-base font-semibold text-slate-900">
      Course {coursenum}
    </h2>

    {/* Inputs row */}
    <div className="flex flex-wrap items-center gap-6 text-sm">
      {/* Credits */}
      <div className="flex flex-col gap-0.5">
        <span className="text-xs text-slate-500">Credits</span>
        <input
          type="number"
          min={0}
          value={course.credits}
          onChange={(e) => handleChange("credits", e.target.value)}
          className="px-2 py-1.5 rounded-md border border-slate-200
                     text-slate-900 w-20 text-sm"
        />
      </div>

      {/* Grade */}
      <div className="flex flex-col gap-0.5">
        <span className="text-xs text-slate-500">Grade</span>
        <select
          value={course.grade}
          onChange={(e) => handleChange("grade", e.target.value)}
          className="px-2 py-1.5 rounded-md border border-slate-200
                     bg-white text-slate-900 w-20 text-sm"
        >
          {["AS", "AA", "AB", "BB", "BC", "CC", "CD", "DD", "F"].map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>
    </div>
  </div>
</div> 



  )
}

export default Card

