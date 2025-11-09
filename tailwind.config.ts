import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neutral: {
          base: "#F7F5F1",
          mist: "#E5E7EA",
          charcoal: "#2B2E32"
        },
        accent: {
          mint: "#76D8C5",
          tangerine: "#FF9A57"
        },
        flavors: {
          lemonLime: "#D3F36F",
          berry: "#9A7BFF",
          mango: "#FFCF6F",
          cola: "#5C3A2E",
          watermelon: "#FF6F88"
        }
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        display: ["'Syne'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
