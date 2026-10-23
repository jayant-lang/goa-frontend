import type { Format, FormData, Position } from '../types'

const BUILDER_TITLES = [
  'VIBE CODER',
  'BUG WHISPERER',
  'PIXEL PIRATE',
  'CHAOS ENGINEER',
  'IDEA ALCHEMIST',
  'SHIP CAPTAIN',
  'FULL-STACK DREAMER',
  'API WIZARD',
]

const ROLES = [
  'Builder',
  'Hacker',
  'Designer',
  'Mentor',
  'Organizer',
  'Speaker',
  'Judge',
  'Volunteer',
]

interface Props {
  format: Format
  formData: FormData
  onFormChange: (data: FormData) => void
  position: Position
  onPositionChange: (position: Position) => void
}

export default function BuilderForm({
  format,
  formData,
  onFormChange,
  position,
  onPositionChange,
}: Props) {
  const handleRandomTitle = () => {
    const randomTitle = BUILDER_TITLES[Math.floor(Math.random() * BUILDER_TITLES.length)]
    onFormChange({ ...formData, title: randomTitle })
  }

  return (
    <div className="space-y-6 slide-up">
      {/* Step 2: The Build */}
      {format === 'builderid' && (
        <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 rounded-3xl p-8 border border-pink-500/20 glass-effect backdrop-blur-xl">
          <h2 className="text-xl font-black text-transparent bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text mb-2 flex items-center gap-2">
            <span className="text-pink-400">🎨</span>STEP 02: THE BUILD
          </h2>
          <p className="text-gray-400 text-sm mb-6">Tell us about yourself</p>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-3 uppercase tracking-widest">Your Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  onFormChange({ ...formData, name: e.target.value })
                }
                placeholder="Enter your name"
                className="w-full bg-slate-900/50 border border-pink-400/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-400/50 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 mb-3 uppercase tracking-widest">Stack / Role</label>
              <input
                type="text"
                value={formData.stack}
                onChange={(e) =>
                  onFormChange({ ...formData, stack: e.target.value })
                }
                placeholder="e.g. AI + Frontend + Product"
                className="w-full bg-slate-900/50 border border-pink-400/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-400/50 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300"
              />
            </div>

            {format === 'builderid' && (
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-3 uppercase tracking-widest">Builder Title</label>
                <div className="flex gap-2">
                  <select
                    value={formData.title}
                    onChange={(e) =>
                      onFormChange({ ...formData, title: e.target.value })
                    }
                    className="flex-1 bg-slate-900/50 border border-pink-400/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-400/50 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300 cursor-pointer font-semibold"
                  >
                    {BUILDER_TITLES.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleRandomTitle}
                    className="px-4 py-3 bg-gradient-to-r from-pink-500/20 to-pink-500/10 border border-pink-400/30 rounded-xl text-pink-400 hover:from-pink-500/30 hover:to-pink-500/20 hover:border-pink-400/50 transition-all duration-300 font-bold text-lg"
                  >
                    ⚡
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 3: Position Photo */}
      {format === 'builderid' && (
        <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 rounded-3xl p-8 border border-orange-500/20 glass-effect backdrop-blur-xl">
          <h2 className="text-xl font-black text-transparent bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text mb-2 flex items-center gap-2">
            <span className="text-orange-400">🎯</span>STEP 03: POSITION PHOTO
          </h2>
          <p className="text-gray-400 text-sm mb-6">Adjust how your photo appears in the frame</p>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Zoom Level</label>
                <span className="text-lg font-black text-transparent bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text">
                  {position.zoom.toFixed(2)}x
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.1"
                value={position.zoom}
                onChange={(e) =>
                  onPositionChange({
                    ...position,
                    zoom: parseFloat(e.target.value),
                  })
                }
                className="w-full h-3 bg-gradient-to-r from-orange-500/20 to-orange-500/10 rounded-full appearance-none cursor-pointer slider"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Left ← → Right</label>
                <span className="text-lg font-black text-transparent bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text">
                  {position.x > 0 ? `+${position.x}` : position.x}
                </span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                value={position.x}
                onChange={(e) =>
                  onPositionChange({
                    ...position,
                    x: parseInt(e.target.value),
                  })
                }
                className="w-full h-3 bg-gradient-to-r from-orange-500/20 to-orange-500/10 rounded-full appearance-none cursor-pointer slider"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Up ↑ ↓ Down</label>
                <span className="text-lg font-black text-transparent bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text">
                  {position.y > 0 ? `+${position.y}` : position.y}
                </span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                value={position.y}
                onChange={(e) =>
                  onPositionChange({
                    ...position,
                    y: parseInt(e.target.value),
                  })
                }
                className="w-full h-3 bg-gradient-to-r from-orange-500/20 to-orange-500/10 rounded-full appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

<style>{`
.slider::-webkit-slider-thumb {
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF8C00, #FF6B35);
  cursor: pointer;
  border: 2px solid rgba(255, 215, 0, 0.5);
  box-shadow: 0 0 10px rgba(255, 107, 53, 0.5);
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF8C00, #FF6B35);
  cursor: pointer;
  border: 2px solid rgba(255, 215, 0, 0.5);
  box-shadow: 0 0 10px rgba(255, 107, 53, 0.5);
}`}</style>
