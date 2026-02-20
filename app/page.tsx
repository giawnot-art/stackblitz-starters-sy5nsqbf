import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-4">
      
      {/* Logo */}
      <div className="mb-8 text-center">
        <h1 className="text-6xl font-black tracking-tight">
          TERM<span className="text-emerald-400">SHEET</span>
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          You build it. They fund it. Only one wins.
        </p>
      </div>

      {/* Modalità di gioco */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl mb-10">
        
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-emerald-400 transition-all cursor-pointer">
          <div className="text-3xl mb-3">🤖</div>
          <h2 className="text-xl font-bold mb-1">Solo</h2>
          <p className="text-gray-400 text-sm">Gioca come Founder contro un investitore virtuale. Perfetto per imparare.</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-emerald-400 transition-all cursor-pointer">
          <div className="text-3xl mb-3">⚔️</div>
          <h2 className="text-xl font-bold mb-1">Duel</h2>
          <p className="text-gray-400 text-sm">Founder vs Investor. Sfida un amico con un link.</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-emerald-400 transition-all cursor-pointer">
          <div className="text-3xl mb-3">👥</div>
          <h2 className="text-xl font-bold mb-1">Group</h2>
          <p className="text-gray-400 text-sm">Da 3 a 8 giocatori. Ruoli diversi, obiettivi diversi.</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-emerald-400 transition-all cursor-pointer">
          <div className="text-3xl mb-3">🏆</div>
          <h2 className="text-xl font-bold mb-1">Tournament</h2>
          <p className="text-gray-400 text-sm">N startup in parallelo. Vince chi raggiunge la valutazione più alta.</p>
        </div>

      </div>

      {/* CTA */}
      <button className="bg-emerald-400 text-gray-950 font-black text-lg px-10 py-4 rounded-2xl hover:bg-emerald-300 transition-all">
        Inizia a giocare
      </button>

      {/* Footer */}
      <p className="text-gray-600 text-sm mt-10">
        Gratis per studenti · Per le scuole contatta{' '}
        <span className="text-emerald-400">hello@termsheet.gg</span>
      </p>

    </main>
  )
}
