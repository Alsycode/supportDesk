/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary': '#2c4e86',
        'primary-dark': '#102c4e',
        'light-gray': '#f3f4f6',
        'dark-gray': '#1f2937',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}