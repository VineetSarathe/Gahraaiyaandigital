/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Gahraaiyan Digital Color Theme
        primary: {
          50: '#faf9f7',
          100: '#f5f1ed',
          200: '#ede4d9',
          300: '#e4d7c5',
          400: '#d4be97',
          500: '#c4a569',
          600: '#b8945a',
          700: '#9a794a',
          800: '#7c5e3b',
          900: '#644930',
        },
        dark: {
          50: '#f9f9f9',
          100: '#f3f3f3',
          200: '#e7e7e7',
          300: '#dbdbdb',
          400: '#bfbfbf',
          500: '#a3a3a3',
          600: '#949494',
          700: '#767676',
          800: '#585858',
          900: '#4a4a4a',
          950: '#262626',
        },
        accent: {
          gold: '#d4af37',
          'dark-gold': '#b8945a',
          'light-gold': '#e8d4a0',
        },
      },
      backgroundColor: {
        dark: '#1a1a1a',
        'dark-secondary': '#262626',
        'dark-tertiary': '#3a3a3a',
      },
      textColor: {
        'light': '#ffffff',
        'light-secondary': '#e0e0e0',
        'light-tertiary': '#b0b0b0',
      },
    },
  },
  plugins: [],
}