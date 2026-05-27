import React from 'react'
import { formatCurrency, formatGains, formatCurrentPrice, formatHoldings, formatAvgBuyPrice } from '../utils/format'

const ExactTooltip = ({ formatted, exact, label = 'Exact Value', textClass }) => (
  <div className="relative group/tooltip inline-block text-right">
    <div className={`${textClass} cursor-help border-b border-dashed border-slate-300 dark:border-slate-700/50 pb-0.5 inline-block`}>
      {formatted}
    </div>
    <span className="pointer-events-none absolute bottom-full mb-2 right-0 opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-150 bg-slate-900 dark:bg-slate-950 text-white text-[10px] font-semibold px-2.5 py-1.5 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-slate-700 dark:border-slate-800 z-50 whitespace-nowrap">
      {label}: <span className="text-blue-400 font-bold">{exact}</span>
    </span>
  </div>
)

export default function HoldingRow({ holding, selected, onToggle }) {
  const stcg = holding.stcg.gain
  const ltcg = holding.ltcg.gain

  const displayName = holding.coin === 'WBTC' ? 'Wrapped Bitc...' : holding.coinName

  const stcgValColor = stcg >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'
  const stcgSubColor = stcg >= 0 ? 'text-slate-400 dark:text-slate-500' : 'text-[#ef4444]'

  const ltcgValColor = ltcg >= 0 ? 'text-slate-400 dark:text-slate-550' : 'text-[#ef4444]'
  const ltcgSubColor = 'text-slate-450 dark:text-slate-500'

  return (
    <tr className="border-b border-slate-100 dark:border-[#1e202c] hover:bg-slate-50/80 dark:hover:bg-[#171922] transition-colors duration-150">
      <td className="py-4 pl-5 text-left">
        <input 
          type="checkbox" 
          checked={selected} 
          onChange={onToggle}
          className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-transparent text-blue-500 focus:ring-0 focus:ring-offset-0 cursor-pointer" 
        />
      </td>

      <td className="py-4 px-4 text-left">
        <div className="flex items-center gap-3">
          <img 
            src={holding.logo} 
            alt={holding.coin} 
            className="w-7 h-7 rounded-full object-cover bg-slate-100 dark:bg-slate-800" 
          />
          <div>
            <div className="text-sm font-semibold text-slate-800 dark:text-white leading-tight">
              {displayName}
            </div>
            <div className="text-[11px] text-slate-450 dark:text-slate-500 mt-0.5 font-medium">
              {holding.coin}
            </div>
          </div>
        </div>
      </td>

      <td className="py-4 px-4 text-right">
        <div className="leading-tight">
          <ExactTooltip 
            formatted={formatHoldings(holding.totalHolding, holding.coin)} 
            exact={holding.totalHolding.toString()} 
            label="Exact Holdings"
            textClass="text-sm font-semibold text-slate-800 dark:text-white"
          />
        </div>
        <div className="mt-1">
          <ExactTooltip 
            formatted={formatAvgBuyPrice(holding.averageBuyPrice, holding.coin)} 
            exact={holding.averageBuyPrice.toString()} 
            label="Exact Average Buy Price"
            textClass="text-[11px] text-slate-450 dark:text-slate-500 font-medium"
          />
        </div>
      </td>

      <td className="py-4 px-4 text-right">
        <ExactTooltip 
          formatted={formatCurrentPrice(holding.currentPrice)} 
          exact={holding.currentPrice.toString()} 
          label="Exact Current Price"
          textClass="text-sm font-semibold text-slate-800 dark:text-white"
        />
      </td>

      <td className="py-4 px-4 text-right">
        <div className="leading-tight">
          <ExactTooltip 
            formatted={formatGains(stcg)} 
            exact={stcg.toString()} 
            label="Exact Short-Term Gain"
            textClass={`text-sm font-semibold ${stcgValColor}`}
          />
        </div>
        <div className="mt-1">
          <ExactTooltip 
            formatted={formatHoldings(holding.stcg.balance, holding.coin)} 
            exact={holding.stcg.balance.toString()} 
            label="Exact Short-Term Balance"
            textClass={`text-[11px] font-medium ${stcgSubColor}`}
          />
        </div>
      </td>

      <td className="py-4 px-4 text-right">
        <div className="leading-tight">
          <ExactTooltip 
            formatted={formatGains(ltcg)} 
            exact={ltcg.toString()} 
            label="Exact Long-Term Gain"
            textClass={`text-sm font-semibold ${ltcgValColor}`}
          />
        </div>
        <div className="mt-1">
          <ExactTooltip 
            formatted={formatHoldings(holding.ltcg.balance, holding.coin)} 
            exact={holding.ltcg.balance.toString()} 
            label="Exact Long-Term Balance"
            textClass={`text-[11px] font-medium ${ltcgSubColor}`}
          />
        </div>
      </td>

      <td className="py-4 pr-6 text-right">
        {selected ? (
          <ExactTooltip 
            formatted={formatHoldings(holding.totalHolding, holding.coin)} 
            exact={holding.totalHolding.toString()} 
            label="Exact Amount to Sell"
            textClass="text-sm font-semibold text-slate-800 dark:text-white"
          />
        ) : (
          <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">-</span>
        )}
      </td>
    </tr>
  )
}
