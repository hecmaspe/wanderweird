/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: "#faf6f0",
          100: "#f5efe6",
          200: "#f0e8d8",
          300: "#d4c4a8",
          400: "#c4956a",
          500: "#8b7355",
          600: "#5a4a36",
          700: "#2a1f14",
        },
      },
      fontFamily: {
        serif: ['"Crimson Pro"', "Georgia", "serif"],
        mono: ['"DM Mono"', "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.3s ease forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
