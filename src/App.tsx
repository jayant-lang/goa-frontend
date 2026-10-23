import { useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import FormatTabs from './components/FormatTabs'
import PhotoUpload from './components/PhotoUpload'
import BuilderForm from './components/BuilderForm'
import Preview from './components/Preview'
import Footer from './components/Footer'
import type { Format, PhotoData, FormData } from './types'

function App() {
  const [format, setFormat] = useState<Format>('builderid')
  const [photo, setPhoto] = useState<PhotoData | null>(null)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    stack: '',
    title: 'VIBE CODER'
  })
  const [position, setPosition] = useState({ zoom: 1.25, x: 0, y: 0 })

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      <Header />
      
      <main className="relative">
        <HeroSection />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Format Selection */}
          <div className="mb-12">
            <FormatTabs format={format} onChange={setFormat} />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Upload & Form */}
            <div className="lg:col-span-2 space-y-6">
              <PhotoUpload photo={photo} onPhotoChange={setPhoto} />
              
              {photo && (
                <BuilderForm
                  format={format}
                  formData={formData}
                  onFormChange={setFormData}
                  position={position}
                  onPositionChange={setPosition}
                />
              )}
            </div>

            {/* Right: Preview */}
            {photo && (
              <div className="lg:col-span-1">
                <Preview
                  photo={photo}
                  format={format}
                  formData={formData}
                  position={position}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
