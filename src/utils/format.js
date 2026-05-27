export const formatCurrency = num => {
  if (!num || isNaN(num)) return '$0.00'
  const val = Number(num)
  return `${val < 0 ? '-' : ''}$${Math.abs(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export const formatNumberShort = num => {
  if (!num) return '0'
  const val = Number(num)
  return Math.abs(val) >= 1e5 ? val.toExponential(2) : val.toLocaleString('en-US', { maximumFractionDigits: 6 })
}
