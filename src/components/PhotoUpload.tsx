import { useRef } from 'react'
import type { PhotoData } from '../types'

interface Props {
  photo: PhotoData | null
  onPhotoChange: (photo: PhotoData | null) => void
}

export default function PhotoUpload({ photo, onPhotoChange }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropZoneRef = useRef<HTMLDivElement>(null)

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        onPhotoChange({
          file,
          preview: e.target?.result as string,
          width: img.naturalWidth,
          height: img.naturalHeight
        })
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    dropZoneRef.current?.classList.add('bg-gradient-to-br', 'from-cyan-500/30', 'to-cyan-500/10', 'border-cyan-400')
  }

  const handleDragLeave = () => {
    dropZoneRef.current?.classList.remove('bg-gradient-to-br', 'from-cyan-500/30', 'to-cyan-500/10', 'border-cyan-400')
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    dropZoneRef.current?.classList.remove('bg-gradient-to-br', 'from-cyan-500/30', 'to-cyan-500/10', 'border-cyan-400')
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }

  return (
    <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 rounded-3xl p-8 border border-cyan-500/20 glass-effect backdrop-blur-xl slide-up">
      <div className="mb-6">
        <h2 className="text-xl font-black text-transparent bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text mb-2 flex items-center gap-2">
          <span className="text-cyan-400">📸</span>STEP 01: YOUR PHOTO
        </h2>
        <p className="text-gray-400 text-sm">Choose a photo of yourself or your moment</p>
      </div>

      {!photo ? (
        <div
          ref={dropZoneRef}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border-2 border-dashed border-cyan-400/30 rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 hover:from-cyan-500/20 hover:to-cyan-500/10 hover:border-cyan-400/60 group"
        >
          <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">+</div>
          <p className="text-white font-bold text-lg mb-2">Drop your photo here</p>
          <p className="text-gray-400 text-sm mb-4">or click to browse</p>
          <p className="text-gray-500 text-xs">JPG, PNG, WEBP, HEIC • Max 15MB</p>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="relative rounded-2xl overflow-hidden cursor-pointer group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-pink-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <img
            src={photo.preview}
            alt="Preview"
            className="w-full h-64 object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-2xl">
            <span className="text-white font-bold text-lg">Change Photo</span>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleFileSelect(file)
        }}
      />
    </div>
  )
}
