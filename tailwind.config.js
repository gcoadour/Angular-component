/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tesla-bg': '#f5f5f5', // Light grey background seen in map areas
        'tesla-blue': '#4a90e2', // Navigation line blue
        'tesla-dark': '#222222', // Dark text/elements
      },
      fontFamily: {
        sans: ['"Gotham"', '"Helvetica Neue"', 'Arial', 'sans-serif'], // Tesla uses Gotham usually, falling back
      }
    },
  },
  plugins: [],
}
