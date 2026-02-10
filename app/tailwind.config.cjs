/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "osp-bg": "#f4f4ee",
        "osp-card": "#fffef8",
        "osp-ink": "#142018",
        "osp-muted": "#4f5e53",
        "osp-accent": "#2d6b53"
      }
    }
  },
  plugins: []
};
