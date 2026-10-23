import type { Position } from '../types'

export function generatePFPFrame(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  position: Position
) {
  const ctx = canvas.getContext('2d')!
  const size = 1080

  // Background (transparent for PFP frame)
  ctx.clearRect(0, 0, size, size)

  // Draw photo in center
  const photoSize = size * 0.85
  const sourceSize = Math.max(img.width, img.height)
  const scale = (photoSize / sourceSize) * position.zoom

  ctx.save()
  // Circular mask
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, photoSize / 2, 0, Math.PI * 2)
  ctx.clip()

  const drawX = size / 2 - (img.width * scale) / 2 + (position.x * photoSize) / 100
  const drawY = size / 2 - (img.height * scale) / 2 + (position.y * photoSize) / 100

  ctx.drawImage(img, drawX, drawY, img.width * scale, img.height * scale)
  ctx.restore()

  // Decorative border with gradient
  const borderWidth = 12
  const gradient = ctx.createLinearGradient(0, 0, size, size)
  gradient.addColorStop(0, '#FF6B35')
  gradient.addColorStop(0.5, '#FDD835')
  gradient.addColorStop(1, '#00BCD4')

  ctx.strokeStyle = gradient
  ctx.lineWidth = borderWidth
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, photoSize / 2, 0, Math.PI * 2)
  ctx.stroke()

  // HH Goa 2026 badge at bottom
  ctx.fillStyle = 'rgba(26, 26, 46, 0.9)'
  ctx.beginPath()
  ctx.arc(size / 2, size - 80, 50, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = '#FDD835'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(size / 2, size - 80, 50, 0, Math.PI * 2)
  ctx.stroke()

  ctx.font = 'bold 20px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#FDD835'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText("'26", size / 2, size - 80)
}
