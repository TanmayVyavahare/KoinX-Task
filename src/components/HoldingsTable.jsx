import React, { useState } from 'react'
import HoldingRow from './HoldingRow'

export default function HoldingsTable({ holdings, selected, onToggleRow, onToggleAll, sortField, sortDirection, onSort }) {
  const [expanded, setExpanded] = useState(false)
  const allSelected = selected.size === holdings.length && holdings.length > 0

  function SortHeader({ label, field, alignClass = 'text-right' }) {
    const isActive = sortField === field
    return (
      <th className={`px-4 py-3 ${alignClass}`}>
        <button
          onClick={() => onSort(field)}
          className={`group inline-flex items-center gap-1.5 focus:outline-none hover:text-slate-800 dark:hover:text-white transition-colors duration-150 cursor-pointer ${
            alignClass === 'text-right' ? 'flex-row-reverse justify-start' : 'justify-start'
          } ${isActive ? 'text-blue-600 dark:text-blue-400 font-extrabold' : 'text-slate-500 dark:text-slate-400'}`}
        >
          <span>{label}</span>
          <span className={`text-[9px] transition-all duration-150 ${
            isActive ? 'opacity-100 text-blue-600 dark:text-blue-400' : 'opacity-0 group-hover:opacity-50 text-slate-500 dark:text-slate-400'
          }`}>
            {isActive && sortDirection === 'asc' ? '▲' : '▼'}
          </span>
        </button>
      </th>
    )
  }

  // Slice list to top 4 unless expanded
  const visibleHoldings = expanded ? holdings : holdings.slice(0, 4)

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-[#0f172a]/60 backdrop-blur-xl p-6 rounded-xl border border-slate-200 dark:border-slate-800/80 shadow-[0_4px_25px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.3)] transition-colors duration-300">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white transition-colors duration-300">Asset Holdings</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-300">Select assets to simulate Tax Loss Harvesting. Click headers to sort.</p>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300">
            {holdings.length} Assets Listed
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] table-auto border-collapse">
            <thead>
              <tr className="text-xs font-bold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800/80 pb-3 transition-colors duration-300">
                <th className="px-4 py-3 text-center w-10">
                  <input 
                    type="checkbox" 
                    checked={allSelected} 
                    onChange={onToggleAll}
                    className="rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-500 focus:ring-blue-500/30 w-4 h-4 cursor-pointer" 
                  />
                </th>
                <SortHeader label="Asset" field="coin" alignClass="text-left" />
                <SortHeader label="Holdings / Avg Buy Price" field="holdings" />
                <SortHeader label="Current Price" field="currentPrice" />
                <SortHeader label="Short-Term Gain" field="stcg" />
                <SortHeader label="Long-Term Gain" field="ltcg" />
                <SortHeader label="Amount to Sell" field="amountToSell" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/50">
              {visibleHoldings.map(({ h, originalIndex }) => (
                <HoldingRow
                  key={originalIndex}
                  idx={originalIndex}
                  holding={h}
                  selected={selected.has(originalIndex)}
                  onToggle={() => onToggleRow(originalIndex)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {holdings.length > 4 && (
        <div className="flex justify-center">
          <button
            onClick={() => setExpanded(prev => !prev)}
            className="text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-5 py-2.5 rounded-lg hover:bg-blue-500/20 hover:border-blue-500/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all duration-150 focus:outline-none flex items-center gap-2"
          >
            <span>
              {expanded ? 'Show Less' : `Show More (${holdings.length - 4} more)`}
            </span>
            <span className={`text-[8px] transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
