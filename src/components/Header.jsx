import React from 'react'

export default function Header({ isDark, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800/60 pb-5 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <div className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-500 dark:from-blue-400 dark:via-blue-500 dark:to-indigo-400 bg-clip-text text-transparent">
          KoinX
        </div>
        <div className="h-4 w-px bg-slate-300 dark:bg-slate-800" />
        <h1 className="text-xs font-bold text-slate-500 dark:text-slate-300 tracking-wide uppercase">
          Tax Loss Harvesting
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Toggle Theme Action Button */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-slate-600 dark:text-slate-300 transition-all duration-150 border border-slate-300 dark:border-slate-700/50 shadow-sm focus:outline-none flex items-center justify-center cursor-pointer"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? (
            <span className="text-sm">☀️</span>
          ) : (
            <span className="text-sm">🌙</span>
          )}
        </button>

        {/* How it works button with tooltip */}
        <div className="relative group z-50">
          <button className="text-xs font-bold text-blue-600 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full hover:bg-blue-500/20 transition-all duration-150 shadow-[0_0_15px_rgba(59,130,246,0.05)] focus:outline-none cursor-pointer">
            How it works?
          </button>

          {/* Dynamic Tooltip Explanation Card */}
          <div className="absolute right-0 mt-3 w-85 p-5 bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200 dark:border-slate-800 shadow-[0_10px_35px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.7)] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 ease-out origin-top-right transform scale-95 group-hover:scale-100">
            <h4 className="text-sm font-bold text-slate-850 dark:text-white mb-2 flex items-center gap-2">
              <span className="text-blue-500 dark:text-blue-400 font-bold">ℹ</span> Tax Loss Harvesting Explained
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
              Tax Loss Harvesting is a strategy to reduce your tax liabilities. You sell assets that are currently trading at a loss (negative gains) to offset the realized capital gains profits from other investments.
            </p>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800/80 mb-3">
              <div className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-slate-400 tracking-wider">Example Scenario:</div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1">
                If you have **$1,000** in capital gains, and you sell an underperforming asset with a **-$400** loss, your net taxable gains reduce to **$600**, instantly saving you taxes on the offset amount!
              </p>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed italic">
              *Ensure you are aware of your local jurisdiction's wash-sale or buy-back rules before trading.
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
