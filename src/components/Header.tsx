export default function Header() {
  return (
    <header className="border-b border-cyan-500/20 backdrop-blur-md sticky top-0 z-50 bg-gradient-to-r from-slate-950/95 via-slate-900/95 to-slate-950/95 glass-effect-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg neon-glow-cyan transform group-hover:scale-110 transition-all duration-300">
            HH
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">GOA</span>
            <span className="text-lg font-bold text-orange-400 animate-pulse">'26</span>
          </div>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-bold text-gray-300">
          <span className="text-transparent bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text cursor-pointer hover:from-cyan-300 hover:to-cyan-200 transition">BUILD</span>
          <span className="text-gray-600">•</span>
          <span className="hover:text-cyan-400 transition cursor-pointer">BEACH</span>
          <span className="text-gray-600">•</span>
          <span className="hover:text-pink-400 transition cursor-pointer">BELONG</span>
        </nav>
      </div>
    </header>
  )
}
