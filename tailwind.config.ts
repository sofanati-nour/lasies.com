import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./libs/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#F7F2E8", dark: "#EDE4D1", light: "#FBF8F2" },
        olive: {
          950: "#121811",
          900: "#1B2419",
          800: "#263222",
          700: "#35442F",
          600: "#4F5F47",
        },
        gold: { light: "#E5CB82", DEFAULT: "#C9A23A", dark: "#7A5C10" },
        ink: { DEFAULT: "#1C1E19", muted: "#5E6157" },
        // Christmas accent: a deep cranberry. Use sparingly (berries, one
        // badge, a thin rule) next to the existing pine/olive and gold.
        berry: { light: "#B5474E", DEFAULT: "#8E2B32", dark: "#5E1A20" },
      },
      fontFamily: {
        // --font-display-f only holds "F" and "f"; everything else is Fraunces.
        display: ["var(--font-display-f)", "var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        // 6 hero slides × 7s = 42s cycle: fade in ~1.3s, hold to 7s, fade out.
        "hero-fade": {
          "0%": { opacity: "0" },
          "3%": { opacity: "1" },
          "16.67%": { opacity: "1" },
          "19.67%": { opacity: "0" },
          "100%": { opacity: "0" },
        },
        "ken-burns": {
          from: { transform: "scale(1.02)" },
          to: { transform: "scale(1.12)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.85)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        marquee: "marquee 40s linear infinite",
        "hero-fade": "hero-fade 42s linear infinite",
        "ken-burns": "ken-burns 21s ease-out infinite alternate",
        twinkle: "twinkle 3.2s ease-in-out infinite",
        sway: "sway 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
