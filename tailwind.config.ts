import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"Spectral"', "ui-serif", "Georgia", "serif"],
        mono: ['"Space Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      colors: {
        // Solarpunk earth-tone palette
        parchment: {
          50: "#fbf6e8",
          100: "#f5efde",
          200: "#ece3c7",
          300: "#d9c9a3",
          400: "#bda775",
        },
        bark: {
          50: "#a89379",
          100: "#8a7558",
          200: "#6e5a44",
          300: "#4a3a2a",
          400: "#2d1e12",
        },
        sage: {
          50: "#e6f0d6",
          100: "#cbe1be",
          200: "#9ec890",
          300: "#6fa264",
          400: "#3f6b46",
          500: "#2d4f31",
        },
        marigold: {
          50: "#fbeac8",
          100: "#f6dba0",
          200: "#ecbe6b",
          300: "#d99a3e",
          400: "#a87328",
        },
        terracotta: {
          50: "#f6d6c0",
          100: "#e9b290",
          200: "#d28560",
          300: "#c2613a",
          400: "#8e3f1e",
        },
        sky: {
          50: "#dbe9f0",
          100: "#b9d4df",
          200: "#7fb0c4",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "bloom": {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "drift": {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "50%": { transform: "translate(20px, -15px) rotate(3deg)" },
        },
        "drift-slow": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-25px, 20px) scale(1.05)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        "sway": {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "bloom": "bloom 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "drift": "drift 18s ease-in-out infinite",
        "drift-slow": "drift-slow 26s ease-in-out infinite",
        "pulse-soft": "pulse-soft 1.4s ease-in-out infinite",
        "sway": "sway 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
