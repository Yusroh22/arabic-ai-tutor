import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: "#FBF6EB",
          dim: "#F3EBD8",
          deep: "#EADFC4",
        },
        ink: {
          DEFAULT: "#211D16",
          soft: "#4A4335",
        },
        lapis: {
          DEFAULT: "#1B3A5C",
          deep: "#0F2740",
          light: "#2C557F",
        },
        gold: {
          DEFAULT: "#B8892E",
          light: "#D9B45C",
          dim: "#8C6A26",
        },
        emerald: {
          DEFAULT: "#1F5C4E",
          deep: "#153F35",
        },
        burgundy: {
          DEFAULT: "#7A3232",
          light: "#9C4A42",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        kufi: ["var(--font-reem-kufi)", "sans-serif"],
        naskh: ["var(--font-naskh)", "serif"],
      },
      backgroundImage: {
        "star-pattern": "url('/pattern-star.svg')",
      },
      keyframes: {
        "slow-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "slow-spin": "slow-spin 120s linear infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
