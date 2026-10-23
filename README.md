# Frame In Goa — HH Goa 2026 Frame Generator

A modern, fast web application for creating branded HH Goa 2026 graphics. Upload a photo and instantly get a professional frame or ID card ready to share on X.

## Features

✨ **Two Format Options**
- Builder ID Card: Full graphic with name, stack, and builder title
- PFP Frame: Circular frame perfect for profile pictures

🚀 **Lightning Fast**
- Canvas-based instant generation
- No waiting, one-pass workflow
- Real-time preview

📸 **Smart Photo Handling**
- Supports JPG, PNG, WEBP, HEIC
- Handles real photos (portrait, landscape, center-cropped)
- Adjustable zoom and position sliders

✨ **Gen-Z Aesthetic**
- Vibrant colors and bold typography
- Professional yet playful design
- Mobile-friendly interface

🔗 **Share Ready**
- One-click download
- Native share API integration
- Prefilled tweet caption

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Styling
- **Canvas API** - Image generation

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
cd "c:\Users\Jayant Tyagi\Desktop\Goa"
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── FormatTabs.tsx
│   ├── PhotoUpload.tsx
│   ├── BuilderForm.tsx
│   ├── Preview.tsx
│   └── Footer.tsx
├── utils/              # Utility functions
│   ├── canvas.ts       # Canvas graphics generation
│   └── pfpFrame.ts     # PFP frame generation
├── types.ts            # TypeScript types
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Design System

### Colors
- **Primary Teal**: `#00BCD4`
- **Accent Orange**: `#FF6B35`
- **Accent Yellow**: `#FDD835`
- **Dark Background**: `#1a1a2e`
- **Navy**: `#0f3460`

### Typography
- **Display**: Space Grotesk (bold, large)
- **Body**: Inter (clean, readable)

## Features in Detail

### Builder ID Card
- Full-body photo with custom sizing
- User's name and tech stack
- Randomly selected "builder title"
- HH Goa branding with 2026 badge
- Professional layout for sharing

### PFP Frame
- Circular photo mask
- Gradient border (orange → yellow → teal)
- Compact HH Goa 2026 badge
- Perfect for Twitter/X profile pictures

## Performance

- **Instant generation**: Uses Canvas API for real-time rendering
- **No server needed**: All processing client-side
- **Mobile optimized**: Responsive design works on all devices
- **Lightweight**: ~2MB total bundle size

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2026 Hacker House Goa. All rights reserved.

---

**Built with 💙 for builders, by builders.**
