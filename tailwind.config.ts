import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { yellow: "#ffe17c", charcoal: "#171e19", sage: "#b7c6c2", ink: "#000000", paper: "#ffffff" },
      },
      fontFamily: {
        display: ["'Cabinet Grotesk'", "system-ui", "sans-serif"],
        body: ["'Satoshi'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px #000000",
        "brutal-lg": "8px 8px 0px 0px #000000",
        "brutal-xl": "12px 12px 0px 0px #000000",
      },
      backgroundImage: {
        "dot-pattern":
          "radial-gradient(circle, rgba(0,0,0,0.10) 1.5px, transparent 1.5px)",
      },
      backgroundSize: { "dot-pattern": "32px 32px" },
    },
  },
  plugins: [],
};
export default config;
