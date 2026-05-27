import React, { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import DisclaimerAccordion from './components/DisclaimerAccordion'
import SummaryCard from './components/SummaryCard'
import HoldingsTable from './components/HoldingsTable'
import LoaderSkeleton from './components/LoaderSkeleton'
import { fetchHoldings, fetchCapitalGains } from './api/mockApi'

function calculateGains(stcg, ltcg) {
  const shortNet = stcg.profits - stcg.losses
  const longNet = ltcg.profits - ltcg.losses
  return {
    st: { ...stcg, net: shortNet },
    lt: { ...ltcg, net: longNet },
    realised: shortNet + longNet,
  }
}

export default function App() {
  const [holdings, setHoldings] = useState([])
  const [capitalGains, setCapitalGains] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(new Set())
  const [sortField, setSortField] = useState('default')
  const [sortDirection, setSortDirection] = useState('asc')
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  useEffect(() => {
    setLoading(true)
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([h, cg]) => {
        // Sort holdings logically: assets with largest losses first
        const sorted = [...h].sort((a, b) => {
          const gainA = (a.stcg?.gain || 0) + (a.ltcg?.gain || 0)
          const gainB = (b.stcg?.gain || 0) + (b.ltcg?.gain || 0)
          return gainA - gainB
        })
        setHoldings(sorted)
        setCapitalGains(cg)
      })
      .finally(() => setLoading(false))
  }, [])

  const sortedHoldings = useMemo(() => {
    if (!holdings) return []
    // Map holdings to include their original unsorted index so selection toggling remains stable
    const mapped = holdings.map((h, index) => ({ h, originalIndex: index }))

    mapped.sort((a, b) => {
      const getVal = x => {
        if (sortField === 'coin') return x.h.coin
        if (sortField === 'holdings') return x.h.totalHolding
        if (sortField === 'currentPrice') return x.h.currentPrice
        if (sortField === 'stcg') return x.h.stcg.gain
        if (sortField === 'ltcg') return x.h.ltcg.gain
        if (sortField === 'amountToSell') return selected.has(x.originalIndex) ? x.h.totalHolding : -1
        return (x.h.stcg?.gain || 0) + (x.h.ltcg?.gain || 0)
      }

      const valA = getVal(a)
      const valB = getVal(b)
      const comparison = typeof valA === 'string' ? valA.localeCompare(valB) : valA - valB
      return sortDirection === 'asc' ? comparison : -comparison
    })

    return mapped
  }, [holdings, sortField, sortDirection, selected])

  const handleSort = field => {
    if (sortField === field) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection(field === 'coin' ? 'asc' : 'desc')
    }
  }

  const pre = useMemo(() => capitalGains ? calculateGains(capitalGains.stcg, capitalGains.ltcg) : null, [capitalGains])

  const post = useMemo(() => {
    if (!capitalGains) return null
    const st = { ...capitalGains.stcg }
    const lt = { ...capitalGains.ltcg }

    // for each selected holding, update profits/losses according to sign
    selected.forEach((idx) => {
      const h = holdings[idx]
      if (!h) return
      const s = h.stcg.gain
      const l = h.ltcg.gain
      if (s > 0) st.profits += s
      else st.losses += Math.abs(s)
      if (l > 0) lt.profits += l
      else lt.losses += Math.abs(l)
    })

    return calculateGains(st, lt)
  }, [capitalGains, holdings, selected])

  const savings = useMemo(() => {
    if (!pre || !post) return 0
    const diff = pre.realised - post.realised
    return diff > 0 ? diff : 0
  }, [pre, post])

  const toggleRow = idx => setSelected(prev => {
    const next = new Set(prev)
    next.has(idx) ? next.delete(idx) : next.add(idx)
    return next
  })

  const toggleSelectAll = () => setSelected(prev => 
    prev.size === holdings.length ? new Set() : new Set(holdings.map((_, i) => i))
  )

  return (
    <div className="min-h-screen p-6 md:p-8 bg-slate-50 text-slate-800 dark:bg-[#080d1a] dark:text-slate-100 antialiased selection:bg-blue-500/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-6">
        <Header isDark={isDark} onToggleTheme={() => setIsDark(d => !d)} />

        <DisclaimerAccordion />

        {loading ? (
          <LoaderSkeleton />
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <SummaryCard type="pre" title="Pre-Harvesting Card" data={pre} />
              <SummaryCard type="post" title="After Harvesting Card" data={post} highlight savings={savings} />
            </div>

            <div className="bg-transparent">
              <HoldingsTable
                holdings={sortedHoldings}
                selected={selected}
                onToggleRow={toggleRow}
                onToggleAll={toggleSelectAll}
                sortField={sortField}
                sortDirection={sortDirection}
                onSort={handleSort}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
