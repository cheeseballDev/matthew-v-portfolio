/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        'main' : '#2C2C2C'
      },
      fontFamily: {
        sans: ['Nunito Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

