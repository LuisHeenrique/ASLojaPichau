/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pichau: {
          red: '#e50914',
          redHover: '#cc0812',
          dark: '#111114',
          card: '#18181c',
          cardHover: '#202026',
          border: '#2a2a33',
        }
      }
    },
  },
  plugins: [],
}
