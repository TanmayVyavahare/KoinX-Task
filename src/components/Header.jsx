import React from 'react'

export default function Header({ isDark, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between pt-4 pb-2">
      <div className="flex items-baseline gap-3">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          Tax Optimisation
        </h1>
        
        <div className="relative group inline-block z-50">
          <button className="text-blue-600 dark:text-blue-500 hover:text-blue-500 dark:hover:text-blue-400 text-sm font-medium underline transition-colors cursor-pointer focus:outline-none">
            How it works?
          </button>
          
          <div className="absolute left-0 mt-2 w-80 p-5 bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200 dark:border-slate-800 shadow-[0_10px_35px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.7)] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 ease-out origin-top-left transform scale-95 group-hover:scale-100">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
              <span className="text-blue-500 dark:text-blue-400 font-bold">ℹ</span> Tax Loss Harvesting Explained
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed mb-3">
              Tax Loss Harvesting is a strategy to reduce your tax liabilities. You sell assets that are currently trading at a loss (negative gains) to offset the realized capital gains profits from other investments.
            </p>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800/80 mb-3">
              <div className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-slate-550 tracking-wider">Example Scenario:</div>
              <p className="text-[11px] text-slate-700 dark:text-slate-350 mt-1">
                If you have **$1,000** in capital gains, and you sell an underperforming asset with a **-$400** loss, your net taxable gains reduce to **$600**, instantly saving you taxes on the offset amount!
              </p>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed italic">
              *Ensure you are aware of your local jurisdiction's wash-sale or buy-back rules before trading.
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onToggleTheme}
        className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-[#121c38]/80 dark:hover:bg-[#1b2f5c]/85 text-slate-650 dark:text-blue-400 transition-all duration-150 border border-slate-200 dark:border-[#1b2f5c]/50 shadow-sm focus:outline-none flex items-center justify-center cursor-pointer"
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
    </header>
  )
}
