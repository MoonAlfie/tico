module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // The path to your React components/files
  ],
  theme: {
    extend: {
      fontFamily: {
        space: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        green: {
          DEFAULT: "#2ecc71",
        },
        wisteria: {
          DEFAULT: "#8e44ad",
        },
        restart: {
          DEFAULT: "#eb4d4b",
        },
      },
    },
  },
  plugins: [],
};
