import React from 'react'
import { formatCurrency, formatNumberShort } from '../utils/format'

// A reusable, premium CSS tooltip component for raw values on hover
const ExactTooltip = ({ formatted, exact, label = 'Exact Value', textClass }) => (
  <div className="relative group/tooltip inline-block text-right">
    <div className={`${textClass} cursor-help border-b border-dashed border-slate-300 dark:border-slate-700/60 pb-0.5 inline-block`}>
      {formatted}
    </div>
    <span className="pointer-events-none absolute bottom-full mb-2 right-0 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-150 bg-slate-950 dark:bg-slate-950 text-white text-[10px] font-semibold px-2.5 py-1.5 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-slate-800 z-50 whitespace-nowrap">
      {label}: <span className="text-blue-400 font-bold">{exact}</span>
    </span>
  </div>
)

export default function HoldingRow({ holding, idx, selected, onToggle }) {
  const st = holding.stcg.gain
  const lt = holding.ltcg.gain

  return (
    <tr 
      className={`border-b border-slate-200 dark:border-slate-800/40 hover:bg-slate-100/50 dark:hover:bg-slate-800/20 transition-all duration-200 ${
        selected ? 'bg-blue-500/5 dark:bg-blue-500/5 hover:bg-blue-500/10 dark:hover:bg-blue-500/10' : ''
      }`}
    >
      <td className="px-4 py-4 text-center">
        <input 
          type="checkbox" 
          checked={selected} 
          onChange={onToggle}
          className="rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-500 focus:ring-blue-500/30 w-4 h-4 cursor-pointer" 
        />
      </td>

      <td className="px-4 py-4 text-left">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={holding.logo} alt={holding.coin} className="w-8 h-8 rounded-full object-cover bg-slate-200 dark:bg-slate-800" />
            {selected && (
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-500 text-[8px] font-bold text-white ring-2 ring-white dark:ring-[#080d1a]">
                ✓
              </span>
            )}
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white transition-colors duration-300">{holding.coin}</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 max-w-[200px] truncate transition-colors duration-300" title={holding.coinName}>
              {holding.coinName}
            </div>
          </div>
        </div>
      </td>

      <td className="px-4 py-4 text-right">
        <ExactTooltip 
          formatted={formatNumberShort(holding.totalHolding)} 
          exact={holding.totalHolding.toString()} 
          label="Exact Holdings"
          textClass="text-sm font-semibold text-slate-800 dark:text-slate-100"
        />
        <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 transition-colors duration-300">Avg {formatCurrency(holding.averageBuyPrice)}</div>
      </td>

      <td className="px-4 py-4 text-right text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors duration-300">
        {formatCurrency(holding.currentPrice)}
      </td>

      <td className="px-4 py-4 text-right space-y-0.5">
        <div>
          <ExactTooltip 
            formatted={`${st >= 0 ? '+' : ''}${formatCurrency(st)}`} 
            exact={st.toString()} 
            label="Exact Short-Term Gain"
            textClass={`text-xs font-bold transition-colors duration-300 ${st >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
          />
        </div>
        <div>
          <ExactTooltip 
            formatted={`Bal: ${formatNumberShort(holding.stcg.balance)}`} 
            exact={holding.stcg.balance.toString()} 
            label="Exact Balance"
            textClass="text-[10px] text-slate-500 dark:text-slate-400"
          />
        </div>
      </td>

      <td className="px-4 py-4 text-right space-y-0.5">
        <div>
          <ExactTooltip 
            formatted={`${lt >= 0 ? '+' : ''}${formatCurrency(lt)}`} 
            exact={lt.toString()} 
            label="Exact Long-Term Gain"
            textClass={`text-xs font-bold transition-colors duration-300 ${lt >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
          />
        </div>
        <div>
          <ExactTooltip 
            formatted={`Bal: ${formatNumberShort(holding.ltcg.balance)}`} 
            exact={holding.ltcg.balance.toString()} 
            label="Exact Balance"
            textClass="text-[10px] text-slate-500 dark:text-slate-400"
          />
        </div>
      </td>

      <td className="px-4 py-4 text-right">
        {selected ? (
          <ExactTooltip 
            formatted={formatNumberShort(holding.totalHolding)} 
            exact={holding.totalHolding.toString()} 
            label="Exact Amount to Sell"
            textClass="text-xs font-extrabold text-blue-650 dark:text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20"
          />
        ) : (
          <span className="text-xs text-slate-400 dark:text-slate-500 transition-colors duration-300">—</span>
        )}
      </td>
    </tr>
  )
}
