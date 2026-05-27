import React, { useState } from 'react'

export default function DisclaimerAccordion() {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-slate-50 dark:bg-[#0b1329] border border-slate-250 dark:border-[#1b2f5c] rounded-xl overflow-hidden shadow-sm dark:shadow-lg transition-all duration-300">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left px-5 py-3.5 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-[#121c38] transition-colors duration-150 focus:outline-none cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-slate-800 dark:text-white tracking-wide">
            Important Notes And Disclaimers
          </span>
        </div>
        
        <span className="text-slate-400">
          <svg className={`w-4 h-4 text-blue-600 dark:text-blue-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          open ? 'max-h-96 border-t border-slate-200 dark:border-[#1b2f5c]' : 'max-h-0'
        }`}
      >
        <ul className="px-5 py-4 space-y-2 text-xs text-slate-655 dark:text-slate-350 leading-relaxed list-none">
          <li className="flex gap-2">
            <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
            <span>This is a mock interactive dashboard simulating Tax Loss Harvesting algorithms.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
            <span>All values, price metrics, logos, and calculations are mock data for demonstration.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
            <span>Executing sales or swaps in active markets has immediate real-world tax and liquidity implications.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
            <span>Please consult a qualified financial planner or tax consultant prior to making investment adjustments.</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
