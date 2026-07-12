import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071A34",
          900: "#0B2447",
          800: "#0F2A52",
          700: "#154C79",
          600: "#1D5CA3",
        },
        gold: {
          300: "#E8CC7A",
          500: "#C9971F",
          600: "#A87A16",
        },
        ivory: {
          50: "#FAF9F6",
          100: "#F3F1EA",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        seal: "0 0 0 3px rgba(201,151,31,0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
