import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "var(--bg-base)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-surface-elevated)",
        primary: "var(--text-primary)",
        muted: "var(--text-muted)",
        hairline: "var(--border-hairline)",
        strong: "var(--border-strong)",
        lime: "var(--accent-lime)",
        tomato: "var(--accent-tomato)",
        cream: "#efe6d8",
        paper: "#f5f4f0",
        ink: "#16161a",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        display: ["var(--font-display)", "Impact", "sans-serif"],
        handwriting: ["var(--font-handwriting)", "cursive"],
      },
      maxWidth: {
        editorial: "1240px",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
};

export default config;
