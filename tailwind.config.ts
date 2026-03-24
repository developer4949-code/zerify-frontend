import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      keyframes: {
        "secure-in": {
          from: { opacity: "0", transform: "translate3d(0, 14px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        "secure-in-tight": {
          from: { opacity: "0", transform: "translate3d(0, 8px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        "secure-shine": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.55" },
        },
        "hero-badge-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "secure-glow-pulse": {
          "0%, 100%": {
            boxShadow:
              "0 0 0 1px rgb(56 189 248 / 0.12), 0 18px 50px rgb(0 0 0 / 0.4)",
          },
          "50%": {
            boxShadow:
              "0 0 0 1px rgb(56 189 248 / 0.28), 0 22px 60px rgb(56 189 248 / 0.08)",
          },
        },
      },
      animation: {
        "secure-in": "secure-in 0.85s cubic-bezier(0.22, 1, 0.36, 1) both",
        "secure-in-tight": "secure-in-tight 0.65s cubic-bezier(0.22, 1, 0.36, 1) both",
        "secure-in-delay-1": "secure-in 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both",
        "secure-in-delay-2": "secure-in 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both",
        "secure-in-delay-3": "secure-in 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.36s both",
        "secure-shine": "secure-shine 5s ease-in-out infinite",
        "hero-badge-float": "hero-badge-float 6s ease-in-out infinite",
        "secure-glow-pulse": "secure-glow-pulse 4.5s ease-in-out infinite",
      },
      colors: {
        ink: "#111827",
        mist: "#f3f4f6",
        signal: "#0f766e",
        ember: "#b45309",
      },
      boxShadow: {
        panel: "0 20px 60px rgba(17, 24, 39, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
