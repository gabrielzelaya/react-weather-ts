/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      container: { center: true, padding: "1rem" },
      maxWidth: { '5xl': '72rem' } // ya usamos max-w-5xl en App
    },
  },
  plugins: [],
};

