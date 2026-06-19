/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf9ef',
          100: '#faf0d7',
          200: '#f4dfae',
          300: '#ecc97b',
          400: '#e4af4a',
          500: '#d4941f',
          600: '#b87618',
          700: '#8f5714',
          800: '#744516',
          900: '#613a16',
        },
        cream: '#faf7f2',
        charcoal: '#1a1a1a',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
