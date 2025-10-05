import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stitch: {
          50:  "#eef7ff",
          100: "#d9efff",
          200: "#b8e0ff",
          300: "#8ccaff",
          400: "#5aa9ff",
          500: "#2a85ff",  // primary
          600: "#1e68d9",
          700: "#174fa8",
          800: "#123d82",
          900: "#0e2f63",
          // playful secondary pink/purple accents like Stitch's ears
          pink:  "#ff80b5",
          purple:"#a78bfa"
        }
      },
      boxShadow: {
        'soft': '0 10px 30px rgba(42,133,255,0.25)',
      },
      fontFamily: {
        display: ['ui-sans-serif','system-ui','"Segoe UI"', 'Roboto', 'Inter', 'sans-serif'],
        body: ['Inter','ui-sans-serif','system-ui','sans-serif']
      }
    },
  },
  plugins: [],
};
export default config;
