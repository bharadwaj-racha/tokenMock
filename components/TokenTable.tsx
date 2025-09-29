'use client'
import React, { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useDispatch, useSelector } from 'react-redux'
import { setTokens, setError, Token } from '../redux/tokensSlice'
import { RootState } from '../redux/store'
import './TokenTable.css' // Your CSS file

// Mock fetch function
async function fetchTokensMock(): Promise<Token[]> {
  await new Promise((r) => setTimeout(r, 400))
  const seed: Token[] = [
    { id: '1', symbol: 'AXM', name: 'Axiom', price: 1.23, change24h: 2.3, liquidity: 15000, category: 'New' },
    { id: '2', symbol: 'TRD', name: 'Trader', price: 0.0123, change24h: -1.1, liquidity: 4000, category: 'FinalStretch' },
    { id: '3', symbol: 'MIG', name: 'Migrated', price: 120, change24h: 5.2, liquidity: 120000, category: 'Migrated' }
  ]
  return Array.from({ length: 40 }).map((_, i) => {
    const base = seed[i % seed.length]
    const jitter = (Math.random() - 0.5) * base.price * 0.02
    return { ...base, id: String(i + 1), price: +(base.price + jitter).toFixed(6) }
  })
}

export default function TokenTable() {
  const dispatch = useDispatch()
  const tokens = useSelector((s: RootState) => s.tokens.tokens)
  const error = useSelector((s: RootState) => s.tokens.error)
  const [q, setQ] = useState('')

  const { data, isLoading, isError } = useQuery<Token[], Error>({
  queryKey: ['tokens'],
  queryFn: fetchTokensMock,
})


  const filtered: Token[] = useMemo(
  () =>
    (data ?? tokens).filter(
      (t) =>
        t.symbol.toLowerCase().includes(q.toLowerCase()) ||
        t.name.toLowerCase().includes(q.toLowerCase())
    ),
  [data, tokens, q]
)


  if (isLoading) return <div className="tt-loading">Loading tokens...</div>
  if (isError) return <div className="tt-error">Error: {error}</div>

  return (
    <div className="tt-container">
      {/* Header */}
      <div className="tt-header">
        <h2>Token Dashboard</h2>
        <p>Live token prices, liquidity & 24h change</p>
      </div>

      {/* Search */}
      <div className="tt-search">
        <input
          placeholder="Search token..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="tt-table-wrapper">
        <table className="tt-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Name</th>
              <th>Price</th>
              <th>24h %</th>
              <th>Liquidity</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="tt-no-data">
                  No tokens found
                </td>
              </tr>
            )}
            {filtered.map((t, i) => (
              <tr key={t.id} className={i % 2 === 0 ? 'tt-row-even' : 'tt-row-odd'}>
                <td className="tt-bold">{t.symbol}</td>
                <td>{t.name}</td>
                <td className="tt-right">${t.price.toLocaleString()}</td>
                <td className={`tt-right ${t.change24h >= 0 ? 'tt-green' : 'tt-red'}`}>
                  {t.change24h.toFixed(2)}%
                </td>
                <td className="tt-right">{t.liquidity.toLocaleString()}</td>
                <td className="tt-center">
                  <span className="tt-badge">{t.category}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
