/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/index.ts"],
  theme: {
    extend: {
      colors: {
        slate: {
          750: "#293548",
        },
      },
      spacing: {
        13: "3.25rem",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
      },
    },
  },
  plugins: [],
};
