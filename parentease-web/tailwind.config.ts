import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effdf5",
          100: "#d9fbea",
          200: "#b5f4d6",
          300: "#84e7bd",
          400: "#4dd3a0",
          500: "#22c38a",
          600: "#16a374",
          700: "#127f5c",
          800: "#10644c",
          900: "#0e513f"
        }
      },
      borderRadius: {
        "2xl": "1.25rem"
      }
    }
  },
  darkMode: ["class"],
  plugins: []
};
export default config;
