import type { FormData, Position } from '../types'

export function generateBuilderIdCard(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  formData: FormData,
  position: Position
) {
  const ctx = canvas.getContext('2d')!
  const width = 1080
  const height = 1350

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#1a1a2e')
  gradient.addColorStop(0.5, '#0f3460')
  gradient.addColorStop(1, '#16213e')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  // Decorative elements
  // Top orange circle
  ctx.fillStyle = '#FF6B35'
  ctx.beginPath()
  ctx.arc(100, 100, 60, 0, Math.PI * 2)
  ctx.fill()

  // Yellow accent
  ctx.fillStyle = '#FDD835'
  ctx.fillRect(width - 120, 80, 100, 100)

  // Teal accent circle
  ctx.strokeStyle = '#00BCD4'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(width - 80, height - 150, 70, 0, Math.PI * 2)
  ctx.stroke()

  // Photo frame
  const photoX = 100
  const photoY = 250
  const photoSize = width - 200
  const sourceSize = Math.max(img.width, img.height)
  const scale = (photoSize / sourceSize) * position.zoom

  ctx.save()
  ctx.beginPath()
  ctx.rect(photoX, photoY, photoSize, photoSize)
  ctx.clip()

  const drawX = photoX + photoSize / 2 - (img.width * scale) / 2 + (position.x * photoSize) / 100
  const drawY = photoY + photoSize / 2 - (img.height * scale) / 2 + (position.y * photoSize) / 100

  ctx.drawImage(img, drawX, drawY, img.width * scale, img.height * scale)
  ctx.restore()

  // Photo border
  ctx.strokeStyle = '#00BCD4'
  ctx.lineWidth = 4
  ctx.strokeRect(photoX, photoY, photoSize, photoSize)

  // Text content
  const textY = photoY + photoSize + 100

  // Title
  ctx.font = 'bold 48px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#FDD835'
  ctx.textAlign = 'center'
  ctx.fillText('HH GOA', width / 2, textY)

  // Builder title box
  ctx.fillStyle = '#FF6B35'
  ctx.fillRect(150, textY + 60, width - 300, 80)

  ctx.font = 'bold 36px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#FFFFFF'
  ctx.textAlign = 'center'
  ctx.fillText(formData.title, width / 2, textY + 110)

  // Name and stack
  const infoY = textY + 200

  ctx.font = 'bold 32px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#00BCD4'
  ctx.textAlign = 'left'
  ctx.fillText(formData.name, 100, infoY)

  ctx.font = '18px Inter, sans-serif'
  ctx.fillStyle = '#9CA3AF'
  ctx.fillText(formData.stack, 100, infoY + 50)

  // 2026 badge
  ctx.fillStyle = '#FF6B35'
  ctx.beginPath()
  ctx.arc(width - 100, 100, 50, 0, Math.PI * 2)
  ctx.fill()

  ctx.font = 'bold 24px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#FFFFFF'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText("'26", width - 100, 100)
}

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

  // Decorative border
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
