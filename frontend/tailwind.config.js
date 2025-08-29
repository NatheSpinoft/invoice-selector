/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: "#faf7f0", // default bg-beige
        beigeLight: {
          50: "#faf7f0",
          100: "#f5f0e6",
          200: "#ede6d6",
          300: "#e3d9c3",
        },
      },
    },
  },
  plugins: [],
};
