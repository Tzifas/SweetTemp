import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './App.tsx',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'bakery-pink': '#FFC0CB',
        'bakery-rose': '#f4a7b9',
        'bakery-cream': '#FFF7ED',
        'bakery-blush': '#FDE2E4',
        'bakery-gold': '#FBBF24',
      },
      fontFamily: {
        elegant: ['Playfair Display', 'serif'],
        handwritten: ['Dancing Script', 'cursive'],
      },
    },
  },
  plugins: [],
} satisfies Config
