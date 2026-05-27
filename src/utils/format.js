export const formatCurrency = (val) => {
  if (val === undefined || val === null || isNaN(val)) return '$0.00'
  const num = Number(val)
  const formatted = Math.abs(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
  return `${num < 0 ? '-' : ''}$${formatted}`
}

export const formatGains = (val) => {
  if (val === undefined || val === null || isNaN(val)) return '$0.00'
  const num = Number(val)
  if (Math.abs(num) >= 1e6) {
    const millions = Math.abs(num) / 1e6
    return `${num < 0 ? '-' : ''}$${millions.toFixed(2)}M`
  }
  return formatCurrency(num)
}

export const formatCurrentPrice = (val) => {
  if (val === undefined || val === null || isNaN(val)) return '$0.00'
  const num = Number(val)
  if (num >= 10000) {
    return `$${(num / 1000).toFixed(2)}K`
  }
  return formatCurrency(num)
}

export const formatHoldings = (val, coin) => {
  if (!val) return `0.00 ${coin}`
  const num = Number(val)
  const maxDecimals = Math.abs(num) < 0.01 && num !== 0 ? 6 : 2
  return `${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: maxDecimals })} ${coin}`
}

export const formatAvgBuyPrice = (val, coin) => {
  if (!val) return `$0.00/${coin}`
  const num = Number(val)
  const maxDecimals = Math.abs(num) < 0.01 && num !== 0 ? 6 : 2
  return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: maxDecimals })}/${coin}`
}

export const formatNumberShort = (val) => {
  if (!val) return '0.00'
  const num = Number(val)
  const maxDecimals = Math.abs(num) < 0.01 && num !== 0 ? 6 : 2
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: maxDecimals })
}
