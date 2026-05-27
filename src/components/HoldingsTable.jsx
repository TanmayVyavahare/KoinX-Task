import React, { useState } from 'react'
import HoldingRow from './HoldingRow'

export default function HoldingsTable({ 
  holdings, 
  selected, 
  onToggleRow, 
  onToggleAll, 
  sortField, 
  sortDirection, 
  onSort 
}) {
  const [expanded, setExpanded] = useState(false)
  const allSelected = selected.size === holdings.length && holdings.length > 0
  const visibleHoldings = expanded ? holdings : holdings.slice(0, 4)

  function SortHeader({ label, field, alignClass = 'text-right' }) {
    const isActive = sortField === field
    return (
      <th className={`py-4 px-4 ${alignClass}`}>
        <button
          onClick={() => onSort(field)}
          className={`group inline-flex items-center gap-1.5 focus:outline-none hover:text-slate-750 dark:hover:text-white transition-colors duration-150 cursor-pointer ${
            alignClass === 'text-right' ? 'flex-row-reverse justify-start' : 'justify-start'
          } ${isActive ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-500 dark:text-slate-400 font-semibold'}`}
        >
          <span>{label}</span>
          <span className={`text-[9px] transition-all duration-150 ${
            isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
          }`}>
            {isActive && sortDirection === 'asc' ? '▲' : '▼'}
          </span>
        </button>
      </th>
    )
  }

  function SortHeaderWithSubtext({ label, subtext, field }) {
    const isActive = sortField === field
    return (
      <th className="py-4 px-4 text-right">
        <button
          onClick={() => onSort(field)}
          className="group inline-flex flex-col items-end focus:outline-none hover:text-slate-750 dark:hover:text-white transition-colors duration-150 cursor-pointer w-full"
        >
          <div className={`inline-flex items-center gap-1.5 ${
            isActive ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-550 dark:text-slate-400 font-semibold'
          }`}>
            <span>{label}</span>
            <span className={`text-[9px] transition-all duration-150 ${
              isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
            }`}>
              {isActive && sortDirection === 'asc' ? '▲' : '▼'}
            </span>
          </div>
          <div className="text-[10px] text-slate-450 dark:text-slate-500 font-normal mt-0.5 leading-none">
            {subtext}
          </div>
        </button>
      </th>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white pl-1 mt-6">
        Holdings
      </h3>

      <div className="bg-white dark:bg-[#12131a] rounded-2xl border border-slate-200 dark:border-[#1e202c] shadow-sm dark:shadow-2xl overflow-hidden transition-all duration-300">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] table-auto border-collapse">
            <thead>
              <tr className="text-xs border-b border-slate-200 dark:border-[#1e202c]">
                <th className="py-4 pl-5 text-left w-12">
                  <input 
                    type="checkbox" 
                    checked={allSelected} 
                    onChange={onToggleAll}
                    className="w-4 h-4 rounded border-slate-350 dark:border-slate-600 bg-transparent text-blue-500 focus:ring-0 focus:ring-offset-0 cursor-pointer" 
                  />
                </th>
                
                <SortHeader label="Asset" field="coin" alignClass="text-left" />
                <SortHeaderWithSubtext label="Holdings" subtext="Avg Buy Price" field="holdings" />
                <SortHeader label="Current Price" field="currentPrice" />
                <SortHeader label="Short-Term" field="stcg" />
                <SortHeader label="Long-Term" field="ltcg" />
                <SortHeader label="Amount to Sell" field="amountToSell" />
              </tr>
            </thead>
            
            <tbody className="divide-y divide-slate-100 dark:divide-[#1e202c]">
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
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setExpanded(prev => !prev)}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/20 px-5 py-2.5 rounded-xl hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-150 focus:outline-none flex items-center gap-2 cursor-pointer"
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
