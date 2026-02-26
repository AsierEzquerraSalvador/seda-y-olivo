/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0a0a1a",
          night: "#0d1129",
          cyan: "#00e5ff",
          magenta: "#ff00d4",
          softblue: "#6ec6ff",
          santorini: "#e8f4fd",
          gold: "#f5c542",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite alternate",
        "fade-up": "fade-up 0.8s ease-out forwards",
      },
      keyframes: {
        "glow-pulse": {
          "0%": { boxShadow: "0 0 20px rgba(0,229,255,0.3), 0 0 40px rgba(255,0,212,0.2)" },
          "100%": { boxShadow: "0 0 30px rgba(0,229,255,0.5), 0 0 60px rgba(255,0,212,0.35)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
