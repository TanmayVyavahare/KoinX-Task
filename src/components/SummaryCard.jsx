import React from 'react'
import { formatCurrency } from '../utils/format'

function Row({ label, value, isBlue }) {
  const labelColor = isBlue ? 'text-blue-100/80' : 'text-slate-500 dark:text-slate-400'
  const valueColor = isBlue ? 'text-white' : 'text-slate-800 dark:text-slate-200'
  return (
    <div className="flex justify-between py-1 border-b border-slate-200/40 dark:border-white/5 last:border-b-0">
      <div className={`text-xs transition-colors duration-300 ${labelColor}`}>{label}</div>
      <div className={`font-semibold text-xs transition-colors duration-300 ${valueColor}`}>{formatCurrency(value)}</div>
    </div>
  )
}

export default function SummaryCard({ type = 'pre', title, data, highlight, savings }) {
  if (!data) return null
  const isBlue = type === 'post'

  return (
    <div 
      className={`p-6 rounded-xl shadow-xl transition-all duration-300 relative overflow-hidden ${
        isBlue 
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white border border-blue-400/20 shadow-[0_4px_30px_rgba(11,110,255,0.25)]' 
          : 'bg-white text-slate-800 border border-slate-200 dark:bg-[#0f172a]/70 dark:text-slate-100 dark:border-slate-800/80 shadow-[0_4px_25px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
      }`}
    >
      {/* Decorative accent element */}
      {isBlue && (
        <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      )}

      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-4">
        <div>
          <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full transition-colors duration-300 ${
            isBlue ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
          }`}>
            {isBlue ? 'Optimized' : 'Current'}
          </span>
          <h2 className={`text-base font-bold mt-1 transition-colors duration-300 ${isBlue ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{title}</h2>
        </div>
        <div className="text-right">
          <div className={`text-[10px] uppercase tracking-wider transition-colors duration-300 ${isBlue ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'}`}>
            Realised Gain
          </div>
          <div className={`text-lg font-extrabold transition-colors duration-300 ${isBlue ? 'text-white' : 'text-slate-950 dark:text-white'}`}>
            {formatCurrency(data.realised)}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className={`p-3 rounded-lg border transition-colors duration-300 ${isBlue ? 'bg-black/15 border-white/5' : 'bg-slate-50 border-slate-200/80 dark:bg-slate-900/50 dark:border-white/5'}`}>
            <div className={`text-xs font-bold mb-2 uppercase tracking-wide transition-colors duration-300 ${isBlue ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'}`}>
              Short-term (STCG)
            </div>
            <div className="space-y-1">
              <Row label="Profits" value={data.st.profits} isBlue={isBlue} />
              <Row label="Losses" value={data.st.losses} isBlue={isBlue} />
              <div className="pt-1 flex justify-between font-bold border-t border-slate-200 dark:border-white/10 mt-1">
                <span className="text-xs">Net STCG</span>
                <span className={`text-xs transition-colors duration-300 ${data.st.net >= 0 ? (isBlue ? 'text-emerald-355' : 'text-emerald-600 dark:text-emerald-400') : (isBlue ? 'text-rose-300' : 'text-rose-600 dark:text-rose-400')}`}>
                  {formatCurrency(data.st.net)}
                </span>
              </div>
            </div>
          </div>

          <div className={`p-3 rounded-lg border transition-colors duration-300 ${isBlue ? 'bg-black/15 border-white/5' : 'bg-slate-50 border-slate-200/80 dark:bg-slate-900/50 dark:border-white/5'}`}>
            <div className={`text-xs font-bold mb-2 uppercase tracking-wide transition-colors duration-300 ${isBlue ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'}`}>
              Long-term (LTCG)
            </div>
            <div className="space-y-1">
              <Row label="Profits" value={data.lt.profits} isBlue={isBlue} />
              <Row label="Losses" value={data.lt.losses} isBlue={isBlue} />
              <div className="pt-1 flex justify-between font-bold border-t border-slate-200 dark:border-white/10 mt-1">
                <span className="text-xs">Net LTCG</span>
                <span className={`text-xs transition-colors duration-300 ${data.lt.net >= 0 ? (isBlue ? 'text-emerald-355' : 'text-emerald-600 dark:text-emerald-400') : (isBlue ? 'text-rose-300' : 'text-rose-600 dark:text-rose-400')}`}>
                  {formatCurrency(data.lt.net)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={`p-3 rounded-lg flex items-center justify-between transition-colors duration-300 ${
          isBlue ? 'bg-white/10' : 'bg-slate-100 border border-slate-200/60 dark:bg-slate-900/80 dark:border-slate-800'
        }`}>
          <div className="text-xs font-semibold">Total Realised Net Capital Gains</div>
          <div className={`text-sm font-extrabold transition-colors duration-300 ${
            data.realised >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
          }`}>
            {formatCurrency(data.realised)}
          </div>
        </div>

        {isBlue && savings > 0 && (
          <div className="bg-emerald-500/20 border border-emerald-500/30 p-3 rounded-lg animate-pulse flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <div className="text-xs font-bold text-emerald-300">
              Tax Harvesting Saved: <span className="text-sm font-extrabold text-white">{formatCurrency(savings)}</span> of gains offset
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
