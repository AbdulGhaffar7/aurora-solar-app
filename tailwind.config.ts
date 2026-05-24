import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          0: "#06080c",
          1: "#0a0d14",
          2: "#0f131c",
        },
        text: {
          0: "#f4f7fb",
          1: "#c9d2e0",
          2: "#8693a8",
          3: "#56627a",
        },
        accent: {
          DEFAULT: "#3b82f6",
          2: "#22d3ee",
        },
        success: "#34d399",
        warning: "#fbbf24",
        danger: "#f87171",
        solar: "#fbbf24",
        battery: "#34d399",
        grid: "#a78bfa",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
      },
      screens: {
        // user spec: 480 / 768 / 1440
        xs: "480px",
        md: "768px",
        xl: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
