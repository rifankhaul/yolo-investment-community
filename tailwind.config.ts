import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        yolo: {
          primary: "#1155CC",
          secondary: "#2563EB",
          text: "#0F172A",
          soft: "#F8FAFC",
          border: "#E5E7EB"
        }
      },
      boxShadow: {
        glow: "0 24px 80px rgba(17, 85, 204, 0.18)",
        card: "0 18px 48px rgba(15, 23, 42, 0.08)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
