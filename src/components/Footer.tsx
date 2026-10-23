export default function Footer() {
  return (
    <footer className="border-t border-cyan-500/20 bg-gradient-to-b from-slate-950/50 to-slate-950 mt-20 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="group">
            <h3 className="text-sm font-black text-transparent bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text uppercase tracking-widest mb-3">
              🎨 Frame In Goa
            </h3>
            <p className="text-gray-400 leading-relaxed font-medium">
              The official builder maker for HH Goa 2026. Create, share, and celebrate your journey.
            </p>
          </div>
          <div className="group">
            <h3 className="text-sm font-black text-transparent bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text uppercase tracking-widest mb-3">
              🚀 About
            </h3>
            <p className="text-gray-400 leading-relaxed font-medium">
              Build, share, and find your people at Hacker House Goa. Connect with builders and makers.
            </p>
          </div>
          <div className="group">
            <h3 className="text-sm font-black text-transparent bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text uppercase tracking-widest mb-3">
              📍 Event Info
            </h3>
            <p className="text-gray-400 leading-relaxed font-medium">
              #FrameInGoa | Goa, India | Oct 28-31, 2026 | 🌴
            </p>
          </div>
        </div>

        <div className="border-t border-cyan-500/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="text-sm text-gray-400 font-medium">
            <span className="text-cyan-400">✨</span> Handcrafted with love for Hacker House Goa • 2026 ©
          </div>
          <div className="flex gap-6 mt-6 md:mt-0 text-sm">
            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 font-bold">
              𝕏 Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-300 font-bold">
              📸 Instagram
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 font-bold">
              🐙 GitHub
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Built with React • Powered by Canvas • Made for makers
          </p>
        </div>
      </div>
    </footer>
  )
}
