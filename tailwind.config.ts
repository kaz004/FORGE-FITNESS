import type { Config } from "tailwindcss"

export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        iron: "#121314",
        plate: "#1a1b1d",
        steel: { DEFAULT: "#26282b", light: "#313438" },
        chalk: { DEFAULT: "#eeece8", soft: "#b3b1ac", dim: "#8d8b87" },
        red: { DEFAULT: "#cf3227", dark: "#b22a20" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config
