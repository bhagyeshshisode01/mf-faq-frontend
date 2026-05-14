import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        groww: {
          green: "#00B386",
          "green-dark": "#009870",
          "green-soft": "#E6F7F1",
        },
        ink: "#1A1A2E",
        muted: "#6B7280",
        "link-blue": "#2A65F9",
        "border-subtle": "#E5E7EB",
        "page-soft": "#F8F9FB",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["64px", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        pill: "24px",
      },
      boxShadow: {
        panel: "-8px 0 32px -8px rgba(15, 23, 42, 0.08)",
        chip: "0 1px 2px rgba(15, 23, 42, 0.04)",
      },
      keyframes: {
        dots: {
          "0%, 20%": { opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "dot-1": "dots 1.4s infinite ease-in-out",
        "dot-2": "dots 1.4s infinite ease-in-out 0.2s",
        "dot-3": "dots 1.4s infinite ease-in-out 0.4s",
        "fade-in": "fadeIn 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
