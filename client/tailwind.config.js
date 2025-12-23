/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E50914', // Netflix/BookMyShow red like
        secondary: '#1A1A1A',
        dark: '#0B0B0B',
      }
    },
  },
  plugins: [],
}
