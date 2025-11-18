// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        //   primary_color : fuchsia-700.,
        dbg: "#121063",
        dcard: "#3ab7bf",
        bermuda: "#78dcca",
      },
    },
  },
  plugins: [daisyui],
};
