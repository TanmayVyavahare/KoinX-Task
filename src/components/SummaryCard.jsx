import React from 'react'
import { formatCurrency, formatGains } from '../utils/format'

export default function SummaryCard({ type = 'pre', title, data, savings = 0 }) {
  if (!data) return null
  const isBlue = type === 'post'

  const isGainsReduced = savings > 0
  const isGainsIncreased = savings < 0
  const absoluteSavings = Math.abs(savings)

  return (
    <div 
      className={`p-6 rounded-2xl transition-all duration-300 relative overflow-hidden ${
        isBlue 
          ? 'bg-gradient-to-br from-[#1d6bf3] to-[#0e52d5] text-white shadow-xl' 
          : 'bg-white dark:bg-[#12131a] text-slate-800 dark:text-white border border-slate-200 dark:border-[#1e202c] shadow-sm dark:shadow-xl'
      }`}
    >
      <div className="grid grid-cols-3 gap-4 mb-5 items-end">
        <div>
          <h2 className={`text-xl font-bold tracking-tight ${isBlue ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
            {title}
          </h2>
        </div>
        <div className={`text-right text-xs font-semibold ${isBlue ? 'text-white/80' : 'text-slate-550 dark:text-slate-400'}`}>
          Short-term
        </div>
        <div className={`text-right text-xs font-semibold ${isBlue ? 'text-white/80' : 'text-slate-550 dark:text-slate-400'}`}>
          Long-term
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 py-2.5 items-center">
        <div className={`text-sm font-semibold ${isBlue ? 'text-white/90' : 'text-slate-500 dark:text-slate-455'}`}>
          Profits
        </div>
        <div className={`text-right text-sm font-semibold ${isBlue ? 'text-white' : 'text-slate-850 dark:text-slate-100'}`}>
          {formatCurrency(data.st.profits)}
        </div>
        <div className={`text-right text-sm font-semibold ${isBlue ? 'text-white' : 'text-slate-850 dark:text-slate-100'}`}>
          {formatCurrency(data.lt.profits)}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 py-2.5 items-center">
        <div className={`text-sm font-semibold ${isBlue ? 'text-white/90' : 'text-slate-500 dark:text-slate-455'}`}>
          Losses
        </div>
        <div className={`text-right text-sm font-semibold ${isBlue ? 'text-white' : 'text-slate-850 dark:text-slate-100'}`}>
          {formatCurrency(data.st.losses)}
        </div>
        <div className={`text-right text-sm font-semibold ${isBlue ? 'text-white' : 'text-slate-850 dark:text-slate-100'}`}>
          {formatCurrency(data.lt.losses)}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 py-2.5 items-center">
        <div className={`text-sm font-semibold ${isBlue ? 'text-white/90' : 'text-slate-500 dark:text-slate-455'}`}>
          Net Capital Gains
        </div>
        <div className={`text-right text-sm font-semibold ${isBlue ? 'text-white' : 'text-slate-850 dark:text-slate-100'}`}>
          {formatCurrency(data.st.net)}
        </div>
        <div className={`text-right text-sm font-semibold ${isBlue ? 'text-white' : 'text-slate-850 dark:text-slate-100'}`}>
          {formatCurrency(data.lt.net)}
        </div>
      </div>

      <div className="mt-8 pt-2 space-y-3">
        <div className={`text-[20px] font-bold tracking-tight flex items-baseline gap-2.5 ${isBlue ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
          <span className="font-semibold">
            {isBlue ? 'Effective Capital Gains:' : 'Realised Capital Gains:'}
          </span>
          <span>
            {formatCurrency(data.realised)}
          </span>
        </div>

        {isBlue && isGainsReduced && (
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-100/90 mt-2">
            <span>🪓</span>
            <span>Your taxable capital gains are reduced by:</span>
            <span className="font-extrabold text-white">{formatGains(absoluteSavings)}</span>
          </div>
        )}

        {isBlue && isGainsIncreased && (
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-100/90 mt-2">
            <span>📈</span>
            <span>Your taxable capital gains are increased by:</span>
            <span className="font-extrabold text-white">{formatGains(absoluteSavings)}</span>
          </div>
        )}
      </div>
    </div>
  )
}
