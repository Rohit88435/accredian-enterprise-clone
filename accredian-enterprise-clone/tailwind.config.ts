import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F1EFE6",
        "paper-dim": "#E7E3D4",
        ink: "#14213D",
        "ink-soft": "#3A4A68",
        brass: "#B8863B",
        "brass-light": "#D9AE6D",
        moss: "#3F5D4E",
        rule: "#D8D2C0",
        midnight: "#0F1A2E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      backgroundImage: {
        "ledger-lines":
          "repeating-linear-gradient(to bottom, transparent, transparent 3.4rem, rgba(20,33,61,0.06) 3.4rem, rgba(20,33,61,0.06) calc(3.4rem + 1px))",
      },
    },
  },
  plugins: [],
};

export default config;
