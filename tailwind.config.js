/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",         // Next.js 14 app folder
    "./pages/**/*.{ts,tsx}",       // Next.js pages (if used)
    "./components/**/*.{ts,tsx}",  // Any components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
