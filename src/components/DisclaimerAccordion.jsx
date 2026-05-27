import React, { useState } from 'react'

export default function DisclaimerAccordion() {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-white/80 dark:bg-[#0f172a]/40 backdrop-blur-md rounded-xl border border-slate-200 dark:border-slate-800/50 shadow-sm overflow-hidden transition-all duration-300">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800/20 transition-colors duration-150 focus:outline-none cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors duration-300">Important Notes & Disclaimers</span>
        </div>
        <span className={`text-slate-400 dark:text-slate-400 text-lg transition-all duration-200 font-bold ${open ? 'rotate-180' : ''}`}>
          ↓
        </span>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          open ? 'max-h-96 border-t border-slate-200 dark:border-slate-800/50' : 'max-h-0'
        }`}
      >
        <ul className="px-6 py-4 space-y-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed list-none transition-colors duration-300">
          <li className="flex gap-2">
            <span className="text-amber-500 dark:text-amber-400 font-bold">•</span>
            <span>This is a mock interactive dashboard simulating Tax Loss Harvesting algorithms.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-amber-500 dark:text-amber-400 font-bold">•</span>
            <span>All values, price metrics, logos, and calculations are mock data for demonstration.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-amber-500 dark:text-amber-400 font-bold">•</span>
            <span>Executing sales or swaps in active markets has immediate real-world tax and liquidity implications.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-amber-500 dark:text-amber-400 font-bold">•</span>
            <span>Please consult a qualified financial planner or tax consultant prior to making investment adjustments.</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
