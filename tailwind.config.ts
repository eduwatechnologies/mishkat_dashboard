import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F5F7F3",
        forest: "#123D2B",
        emerald: "#18764B",
        mint: "#EAF4ED",
        ink: "#17241D",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 12px 34px rgba(29,49,37,.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
