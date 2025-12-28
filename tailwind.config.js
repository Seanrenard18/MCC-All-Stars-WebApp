module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./styles/**/*.{css}",
  ],
  theme: {
    extend: {
      colors: {
        app: {
          DEFAULT: "#0B1220",
          navbar: "#0F172A",
          card: "#111827",
        },
        primary: "#38BDF8",
        primaryGlow: "#7DD3FC",
        textMain: "#E5E7EB",
        textMuted: "#9CA3AF",
        borderLight: "rgba(255,255,255,0.06)",
      },
      fontFamily: {
        inter: ["Inter", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        "glow-md": "0 18px 40px rgba(56,189,248,0.08)",
      },
    },
  },
  plugins: [],
};
