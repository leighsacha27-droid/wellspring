/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#1a1a1a',
        gold: '#C9A84C',
        'wellspring-green': '#4caf7d',
        'warm-white': '#F6F4EF',
      },
    },
  },
  plugins: [],
}
