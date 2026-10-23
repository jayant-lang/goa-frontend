import { useRef, useEffect, useState } from 'react'
import type { Format, PhotoData, FormData, Position } from '../types'
import { generateBuilderIdCard } from '../utils/canvas'
import { generatePFPFrame } from '../utils/pfpFrame'

interface Props {
  photo: PhotoData
  format: Format
  formData: FormData
  position: Position
}

export default function Preview({ photo, format, formData, position }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [imageUrl, setImageUrl] = useState<string>('')

  useEffect(() => {
    const generate = async () => {
      if (!canvasRef.current) return

      const img = new Image()
      img.onload = () => {
        if (format === 'builderid') {
          generateBuilderIdCard(canvasRef.current!, img, formData, position)
        } else {
          generatePFPFrame(canvasRef.current!, img, position)
        }

        const url = canvasRef.current!.toDataURL('image/png')
        setImageUrl(url)
      }
      img.src = photo.preview
    }

    generate()
  }, [photo, format, formData, position])

  const handleDownload = () => {
    if (!imageUrl) return
    const a = document.createElement('a')
    a.href = imageUrl
    a.download = `hh-goa-${format}-${Date.now()}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const handleShare = async () => {
    if (!imageUrl) return

    const blob = await fetch(imageUrl).then((r) => r.blob())
    const file = new File([blob], 'frame-in-goa.png', { type: 'image/png' })

    if (navigator.share) {
      try {
        await navigator.share({
          files: [file],
          title: 'Frame In Goa',
          text: 'I just created my HH Goa 2026 frame! #FrameInGoa',
        })
      } catch (err) {
        console.log('Share cancelled')
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(imageUrl)
      alert('Image copied to clipboard!')
    }
  }

  return (
    <div className="sticky top-24 space-y-6 slide-up">
      <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 rounded-3xl p-8 border border-cyan-500/20 glass-effect backdrop-blur-xl">
        <h2 className="text-xl font-black text-transparent bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text mb-6 flex items-center gap-2">
          <span className="text-cyan-400">✨</span>YOUR GRAPHIC
        </h2>

        <div className="bg-gradient-to-br from-black via-slate-900 to-black rounded-2xl overflow-hidden mb-6 shadow-2xl border border-cyan-500/30 neon-glow-cyan">
          <canvas
            ref={canvasRef}
            width={format === 'builderid' ? 1080 : 1080}
            height={format === 'builderid' ? 1350 : 1080}
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-3 mb-4">
          <button
            onClick={handleDownload}
            className="w-full bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 text-slate-950 font-black py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg shadow-lg hover:shadow-2xl neon-glow-cyan transform hover:scale-105 button-goa"
          >
            ⬇️ DOWNLOAD PNG
          </button>
          <button
            onClick={handleShare}
            className="w-full bg-gradient-to-r from-pink-500 to-pink-400 hover:from-pink-400 hover:to-pink-300 text-slate-950 font-black py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg shadow-lg hover:shadow-2xl neon-glow-pink transform hover:scale-105 button-goa"
          >
            🚀 SHARE ON X
          </button>
        </div>

        <div className="bg-gradient-to-r from-cyan-500/10 to-pink-500/10 border border-cyan-500/20 rounded-xl p-4 text-center">
          <p className="text-sm font-bold text-gray-300 mb-1">✨ Ready to share?</p>
          <p className="text-xs text-gray-400 italic">
            "Your profile has major Goa energy 🌴 #FrameInGoa"
          </p>
        </div>
      </div>
    </div>
  )
}
