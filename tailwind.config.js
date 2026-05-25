/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          light: '#b2f9f3',
          DEFAULT: '#70f0e5',
          glow: '#50f4e4',
          dark: '#0c8086',
        },
        darkbg: {
          lighter: '#1a2d32',
          light: '#142429',
          DEFAULT: '#0f1f23',
          dark: '#091316',
        }
      },
      fontFamily: {
        sans: ['Raleway', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 4px 5px 3px rgba(53, 136, 132, 0.459)',
        'glow-hover': '0 4px 15px 5px rgba(112, 240, 229, 0.6)',
      }
    },
  },
  plugins: [],
}

