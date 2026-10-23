export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Decorative animated elements */}
      <div className="absolute top-12 right-20 w-40 h-40 bg-gradient-to-br from-cyan-400 via-pink-500 to-orange-500 rounded-3xl opacity-20 blur-2xl float"></div>
      <div className="absolute bottom-20 left-20 w-52 h-52 bg-gradient-to-tl from-cyan-500 to-blue-600 rounded-full opacity-15 blur-2xl" style={{ animation: 'float 4s ease-in-out infinite' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-8 slide-up">
          <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-pink-500/20 border border-cyan-400/30 backdrop-blur-md text-transparent bg-clip-text font-bold text-sm">
            ✨ THE OFFICIAL BUILDER MAKER
          </div>
        </div>

        {/* Main heading */}
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-4 leading-tight slide-up" style={{ animationDelay: '0.1s' }}>
            <span className="text-transparent bg-gradient-to-r from-cyan-300 via-pink-400 to-orange-500 bg-clip-text">Put yourself</span>
            <br />
            <span className="text-transparent bg-gradient-to-r from-pink-400 via-orange-500 to-yellow-400 bg-clip-text">in the</span>
            <br />
            <span className="text-transparent bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text font-black italic">frame.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto font-medium leading-relaxed slide-up" style={{ animationDelay: '0.2s' }}>
            A tiny piece of Goa for your profile. <span className="text-transparent bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text font-bold">Make your ID</span>, share your build energy, <span className="text-transparent bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text font-bold">find your people</span>.
          </p>

          {/* CTA */}
          <div className="flex justify-center gap-4 slide-up" style={{ animationDelay: '0.3s' }}>
            <button className="px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 shadow-lg hover:shadow-2xl neon-glow-cyan transform hover:scale-105 transition-all duration-300 button-goa">
              ⚡ Start Creating
            </button>
          </div>
        </div>

        {/* Decorative circles with glow */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 md:mt-24">
          <div className="flex flex-col items-center gap-3 bounce-in" style={{ animationDelay: '0.4s' }}>
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-cyan-500/30 to-cyan-500/10 rounded-3xl flex items-center justify-center border border-cyan-400/50 neon-glow-cyan backdrop-blur-sm">
              <span className="text-4xl md:text-5xl font-black text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">📸</span>
            </div>
            <p className="text-sm font-bold text-gray-300">Upload Photo</p>
          </div>

          <div className="flex flex-col items-center gap-3 bounce-in" style={{ animationDelay: '0.5s' }}>
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-pink-500/30 to-pink-500/10 rounded-3xl flex items-center justify-center border border-pink-400/50 neon-glow-pink backdrop-blur-sm">
              <span className="text-4xl md:text-5xl font-black">🎨</span>
            </div>
            <p className="text-sm font-bold text-gray-300">Pick Style</p>
          </div>

          <div className="flex flex-col items-center gap-3 bounce-in col-span-2 md:col-span-1" style={{ animationDelay: '0.6s' }}>
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-orange-500/30 to-orange-500/10 rounded-3xl flex items-center justify-center border border-orange-400/50 neon-glow-orange backdrop-blur-sm">
              <span className="text-4xl md:text-5xl font-black">⬇️</span>
            </div>
            <p className="text-sm font-bold text-gray-300">Download</p>
          </div>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </section>
  )
}
