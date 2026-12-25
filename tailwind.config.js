/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#111315",
        panel: "#15181b",
        line: "#262a30",
        phaseA: "#c8684a",
        phaseB: "#2f7f87",
        phaseC: "#c79a3b",
      },
    },
  },
  plugins: [],
};
