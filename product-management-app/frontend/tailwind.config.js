/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdf7",
          500: "#0e6e55",
          600: "#0b5a45",
          700: "#094634",
        },
      },
    },
  },
  plugins: [],
};
