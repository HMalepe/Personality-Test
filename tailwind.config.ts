import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dusk: "#14172B",
        surface: "#1D2138",
        surface2: "#252A47",
        parchment: "#F3ECDD",
        muted: "#9AA0BE",
        ember: "#C4623E",
        amber: "#D1A054",
        sage: "#5B7A5E",
        slate: "#5C7AA6",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-work-sans)", "sans-serif"],
      },
      backgroundImage: {
        "dusk-gradient":
          "radial-gradient(circle at 15% 0%, rgba(92,122,166,0.16), transparent 45%), radial-gradient(circle at 85% 100%, rgba(196,98,62,0.14), transparent 50%)",
      },
    },
  },
  plugins: [],
};
export default config;
