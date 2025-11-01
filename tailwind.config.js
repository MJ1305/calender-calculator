// tailwind.config.js
export default {
  darkMode: "class", // 👈 THIS IS CRUCIAL
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
