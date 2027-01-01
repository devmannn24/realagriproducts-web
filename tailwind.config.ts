import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        slateDeep: "#142B1D",
        slateBar: "#0F2116",
        slateElev: "#1D3B28",
        slateLine: "#2F523B",
        cottonIvory: "#F6F3EB",
        cardWhite: "#FDFCF9",
        warmLine: "#DFD9CA",
        harvestGold: {
          DEFAULT: "#D8A84E",
          dark: "#9E6E1E",
        },
        soybeanLeaf: {
          DEFAULT: "#276236",
          bright: "#337A44",
        },
        ink: {
          DEFAULT: "#16241B",
          muted: "#4F5E53",
        },
        whatsapp: {
          DEFAULT: "#1F8A4C",
          hover: "#1A7641",
          bright: "#5BD688",
        },
      },
      fontFamily: {
        serif: [
          "Georgia",
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          '"Times New Roman"',
          '"Noto Serif Devanagari"',
          "serif",
        ],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Noto Sans Devanagari"',
          '"Kohinoor Devanagari"',
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
