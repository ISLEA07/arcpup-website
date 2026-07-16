/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pup: {
          bg: "#0b0713",
          purple: "#8b5cf6",
          pink: "#ec4899",
          gold: "#fbbf24",
        },
      },
      backgroundImage: {
        "pup-gradient":
          "radial-gradient(ellipse at top, rgba(139,92,246,0.25), transparent 60%), radial-gradient(ellipse at bottom right, rgba(236,72,153,0.2), transparent 60%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseSlow: "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
    },
  },
  plugins: [],
};
