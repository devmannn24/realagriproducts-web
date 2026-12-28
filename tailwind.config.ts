import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        slateDeep: "#1E2225",
        slateBar: "#16191B",
        slateElev: "#272D30",
        slateLine: "#3A4145",
        cottonIvory: "#F4EFE6",
        cardWhite: "#FCFBF8",
        warmLine: "#E0D8C8",
        harvestGold: {
          DEFAULT: "#D4A24C",
          dark: "#9E6E1E",
        },
        soybeanLeaf: {
          DEFAULT: "#2F6327",
          bright: "#3E7B32",
        },
        ink: {
          DEFAULT: "#1B2023",
          muted: "#565E61",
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
