/** @type {import('tailwindcss').Config} */
module.exports = {
  corePlugins: {
    preflight: false,
  },
  content: ['./src/**/*.{ts,tsx,js,jsx,html,md,mdx}', './docs/**/*.{ts,tsx,js,jsx,html,md,mdx}', '*.{ts,tsx,js,jsx,html,md,mdx,css}'],
  theme: {
    extend: {},
  },
  plugins: [],
}

