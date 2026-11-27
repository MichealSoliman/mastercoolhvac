/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./src/**/*.{html,js}",
    // Scripts that inject HTML (services dropdown, price calculator) use utility classes too.
    "./assets/js/**/*.js",
  ],
  theme: {
    extend: {
      // Brand colours already used in the HTML (same values each page defines inline).
      colors: {
        primary: '#003459',
        primaryDark: '#001f3f',
        secondary: '#0077be',
      },
    },
  },
  plugins: [],
}