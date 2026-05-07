/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontSize: {
        custom: "2rem",
      },
      screens: {
        mobile: { min: "100px", max: "1049px" },
        // pad: { min: '501px', max: '1180px' },
        pc: { min: "1050px" },
        fold: { max: "350px" },
        special: {
          raw: " (max-aspect-ratio: 1/1) and (min-aspect-ratio: 3/4) ",
        },
      },
      fontFamily: {
        // AVE: "AVE",
        // "San-b": "San-b",
        // "San-h": "San-h",
        // "San-l": "San-l",
        // "San-m": "San-m",
        // "San-r": "San-r",
        // "San-sb": "San-sb",
        "SF-m": "SF-m",
        "Pf-sb": "Pf-sb",
        "PF-m": "SF-m",
        "PF-sb": "PF-sb",
        "DIN-m": "DIN-m",
        "DIN-sb": "DIN-sb",
      },
    },
  },
  plugins: [],
};
