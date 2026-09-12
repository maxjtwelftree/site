// @ts-check

const tailwindColors = require("tailwindcss/colors");
const plugin = require("tailwindcss/plugin");

// System serif stack — no webfont ships. Matches the reference site's
// ui-serif / Iowan Old Style / Charter / Georgia cascade.
const serif = [
  "ui-serif",
  '"Iowan Old Style"',
  "Charter",
  "Georgia",
  "Cambria",
  '"Times New Roman"',
  "serif",
];

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  experimental: {
    optimizeUniversalDefaults: true,
  },
  content: ["./src/**/*.{astro,ts,tsx,css}"],
  theme: {
    fontFamily: {
      // Everything is serif. `sans` is kept as a key so existing `font-sans`
      // usages don't fall back to a browser default.
      sans: serif,
      serif: serif,
      mono: [
        "ui-monospace",
        '"SF Mono"',
        "SFMono-Regular",
        "Menlo",
        "Consolas",
        '"Liberation Mono"',
        "monospace",
      ],
    },
    colors: {
      inherit: tailwindColors.inherit,
      current: tailwindColors.current,
      transparent: tailwindColors.transparent,
      black: tailwindColors.black,
      white: tailwindColors.white,

      // Warm neutral, not cool. Every existing `text-gray-*` becomes warm.
      gray: tailwindColors.stone,

      accent: {
        DEFAULT: "#b54a2c",
        dark: "#e07a55",
      },
    },
    extend: {
      maxWidth: {
        container: "40rem",
      },
      animation: {
        "scale-up": "scale-up 150ms ease-in",
      },
      keyframes: {
        "scale-up": {
          "0%": { transform: "scale(0.9)", opacity: 0 },
          "70%": { transform: "scale(1.02)", opacity: 0.7 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant("selected", '&[aria-selected="true"]');
      addVariant("current", '&[aria-current="true"]');
    }),
  ],
};
