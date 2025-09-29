'use client'
import TokenTable from '../components/TokenTable'

export default function Page() {
  return (
    <main className="p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Axiom Pulse Replica</h1>
        <TokenTable />
      </div>
    </main>
  )
}
