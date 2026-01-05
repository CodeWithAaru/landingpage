import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          // Gamma brand book
          dark: "#15182F",
          light: "#F0F3FF",
          blue: {
            50: "#F0F3FF",  // Gamma Light
            100: "#E2E7FF",
            200: "#CCD4FF",
            300: "#AEB9FF",
            400: "#7F8DFF",
            500: "#485BFF", // Gamma Blue (main)
            600: "#3D4DE0",
            700: "#2E29A6", // Gamma Dark Blue (secondary)
            800: "#221F78",
            900: "#171651",
          },
          green: {
            50: "#E9FFF8",
            100: "#D2FFF1",
            200: "#B7FFE9",
            300: "#96E9C6", // Gamma Dust Aquamarine
            400: "#63F1D0",
            500: "#15F5BA", // Gamma Aquamarine
            600: "#00D8A5",
            700: "#00B98D",
            800: "#008A68",
            900: "#00644B",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        subdisplay: ["var(--font-subdisplay)", "system-ui", "sans-serif"],
      },
      animation: {
        "gradient-shift": "gradient-shift 8s ease infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

