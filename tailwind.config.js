/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#1A1A1A",
        muted: "#5C5C5C",
        subtle: "#8A8A8A",
        rule: "#D0D0D0",
        accent: "#2C3E50",
        cream: "#F5F1E8",
        paper: "#FAF8F3",
      },
    },
  },
  plugins: [],
};
