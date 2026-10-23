import type { Format } from '../types'

interface Props {
  format: Format
  onChange: (format: Format) => void
}

export default function FormatTabs({ format, onChange }: Props) {
  return (
    <div className="flex gap-4 border-b border-cyan-500/20 mb-8 pb-4">
      <button
        onClick={() => onChange('builderid')}
        className={`relative px-8 py-3 font-bold text-lg transition-all duration-300 group ${
          format === 'builderid'
            ? 'text-transparent bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text'
            : 'text-gray-400 hover:text-gray-200'
        }`}
      >
        <span className="mr-2 text-base">🆔</span>Builder ID
        {format === 'builderid' && (
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full neon-glow-cyan" />
        )}
        {format === 'builderid' && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full blur"></div>
        )}
      </button>

      <button
        onClick={() => onChange('pfpframe')}
        className={`relative px-8 py-3 font-bold text-lg transition-all duration-300 group ${
          format === 'pfpframe'
            ? 'text-transparent bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text'
            : 'text-gray-400 hover:text-gray-200'
        }`}
      >
        <span className="mr-2 text-base">🖼️</span>PFP Frame
        {format === 'pfpframe' && (
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 to-pink-400 rounded-full neon-glow-pink" />
        )}
        {format === 'pfpframe' && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-pink-400 rounded-full blur"></div>
        )}
      </button>
    </div>
  )
}
