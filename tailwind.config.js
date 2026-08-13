/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        onaccent: "#0a0d12",
        ink: {
          950: "rgb(var(--c-bg-deep) / <alpha-value>)",
          900: "rgb(var(--c-bg) / <alpha-value>)",
          850: "rgb(var(--c-surface-3) / <alpha-value>)",
          800: "rgb(var(--c-surface) / <alpha-value>)",
          750: "rgb(var(--c-surface-2) / <alpha-value>)",
          700: "rgb(var(--c-surface-strong) / <alpha-value>)",
          600: "rgb(var(--c-surface-stronger) / <alpha-value>)",
        },
        line: {
          DEFAULT: "var(--c-line)",
          soft: "var(--c-line-soft)",
        },
        mist: {
          DEFAULT: "rgb(var(--c-mist) / <alpha-value>)",
          dim: "rgb(var(--c-mist-dim) / <alpha-value>)",
          faint: "rgb(var(--c-mist-faint) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          soft: "#fb923c",
          deep: "#ea580c",
          faint: "rgba(249,115,22,0.12)",
        },
        white: "rgb(var(--c-fg) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.035em",
        tight: "-0.02em",
        wide2: "0.08em",
      },
      borderRadius: {
        card: "1.25rem",
        panel: "1.5rem",
      },
      maxWidth: {
        shell: "76rem",
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 50px -20px rgba(0,0,0,0.6)",
        lift: "0 1px 0 rgba(255,255,255,0.06) inset, 0 30px 70px -30px rgba(0,0,0,0.8)",
        glow: "0 0 0 1px rgba(249,115,22,0.35), 0 20px 60px -20px rgba(249,115,22,0.35)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fadeIn 0.7s ease both",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
