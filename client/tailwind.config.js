/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#171717',
        border: '#262626',
        primary: '#f5f5f5',
        secondary: '#a3a3a3',
        accent: '#3b82f6',
      }
    },
  },
  plugins: [],
}
