/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        slate: '#475569',
        mist: '#e2e8f0',
        teal: '#14b8a6',
        coral: '#fb7185',
        sand: '#f8fafc',
      },
      boxShadow: {
        glow: '0 20px 70px rgba(20, 184, 166, 0.18)',
      },
    },
  },
  plugins: [],
}
