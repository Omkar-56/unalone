/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: '#BB6C43',
          50: '#FAF4F1',
          100: '#F5EAE4',
          200: '#EBD5C9',
          300: '#DFBEAD',
          400: '#CE9374',
          500: '#BB6C43',
          600: '#A65D37',
          700: '#8A4B2B',
          800: '#713E24',
          900: '#5C331E',
        },
        espresso: {
          DEFAULT: '#4A413C',
          50: '#F7F6F5',
          100: '#EDEBE9',
          200: '#DBD7D4',
          300: '#BFB9B4',
          400: '#978F89',
          500: '#746D67',
          600: '#5C544E',
          700: '#4A413C',
          800: '#3D3530',
          900: '#332C28',
          950: '#231E1B',
        },
        oyster: {
          DEFAULT: '#EBEFEE',
          50: '#FAFBFB',
          100: '#F4F6F6',
          200: '#EBEFEE',
          300: '#D9DFDE',
          400: '#BAC4C2',
          500: '#9CA9A7',
        },
      },
    },
  },
  plugins: [],
}
