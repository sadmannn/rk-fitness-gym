/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF5722', // The vivid orange from screenshot
          hover: '#E64A19',
          dark: '#121212',
          card: '#1E1E1E',
          gray: '#A0A0A0'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(to right bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
        'gym-texture': "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')"
      }
    },
  },
  plugins: [],
}
