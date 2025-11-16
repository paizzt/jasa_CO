/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- Ini memberitahu Tailwind untuk scan semua file React Anda
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}