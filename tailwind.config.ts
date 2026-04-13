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
        porcelain: "#FFFCFB",
        pearl: "#F7F7F8",
        cloud: "#FAFAFB",
        mist: "#ECEEF0",
        line: "#E2E3E6",
        charcoal: "#0D0D0F",
        graphite: "#343033",
        blush: "#E8A7B0",
        rose: "#C66F7F",
        gold: "#C9A646"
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
        float: "0 22px 60px rgba(13, 13, 15, 0.22)",
        card: "0 18px 50px rgba(13, 13, 15, 0.10)",
        sheet: "0 -28px 80px rgba(13, 13, 15, 0.24)"
      }
    }
  },
  plugins: []
} satisfies Config;

export default config;
