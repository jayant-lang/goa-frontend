/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'goa-teal': '#00BCD4',
        'goa-dark': '#1a1a2e',
        'goa-navy': '#0f3460',
        'goa-orange': '#FF6B35',
        'goa-yellow': '#FDD835',
        'goa-pink': '#FF1493',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'display': ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
