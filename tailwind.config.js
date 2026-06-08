/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        "serif-tc": ["'Noto Serif TC'", "serif"],
        "sans-tc": ["'Noto Sans TC'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
