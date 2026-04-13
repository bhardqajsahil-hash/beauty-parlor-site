import type { Config } from "tailwindcss";

const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        porcelain: "#F5EDE6",
        pearl: "#FBF7F2",
        cloud: "#FFFDF9",
        mist: "#E8DED4",
        line: "#D8CABD",
        charcoal: "#0B0B0B",
        graphite: "#312D2A",
        blush: "#E8A7B0",
        rose: "#C66F7F",
        gold: "#C8A96A",
        krishna: "#2B5B8C"
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        display: [
          "var(--font-display)",
          "Georgia",
          "serif"
        ]
      },
      boxShadow: {
        float: "0 24px 70px rgba(11, 11, 11, 0.28)",
        card: "0 20px 55px rgba(11, 11, 11, 0.14)",
        sheet: "0 -30px 90px rgba(11, 11, 11, 0.28)"
      }
    }
  },
  plugins: []
} satisfies Config;

export default config;
