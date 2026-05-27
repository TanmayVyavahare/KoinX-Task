// Simple mock API using promises and small delays
import holdingsData from '../mocks/holdings.json'
import gainsData from '../mocks/capitalGains.json'

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export async function fetchHoldings() {
  await delay(600)
  // return as-is; could sort if needed
  return holdingsData
}

export async function fetchCapitalGains() {
  await delay(400)
  return gainsData.capitalGains
}
