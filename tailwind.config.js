/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0a0a0f',
          card: '#12121a',
          border: '#1e1e2e',
        },
        accent: {
          green: '#00ff87',
          amber: '#ffb800',
          red: '#ff4757',
        },
        text: {
          primary: '#e4e4e7',
          muted: '#71717a',
        },
      },
      boxShadow: {
        glow: '0 0 20px rgba(0, 255, 135, 0.2)',
      },
    },
  },
  plugins: [],
}
