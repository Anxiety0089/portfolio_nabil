/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: '#0A0A0A',
        surface: '#141414',
        card: '#1A1A1A',
        border: '#2A2A2A',
        accent: '#4F7FFF',
        'accent-dim': '#1E3A8A',
        primary: '#F5F5F3',
        secondary: '#A3A3A0',
        muted: '#5A5A57',
      },
    },
  },
  plugins: [],
}
