/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#2563eb',
        'primary-dark': '#1d4ed8',
        background: '#0f172a',
        card: '#1e293b',
        text: '#e2e8f0',
        muted: '#94a3b8',
        border: '#334155',
        accent: '#22c55e',
        danger: '#ef4444',
        warning: '#f59e0b',
      },
      boxShadow: {
        glow: '0 0 20px rgba(37, 99, 235, 0.5)',
        'glow-lg': '0 0 40px rgba(37, 99, 235, 0.4)',
      },
    },
  },
  plugins: [],
};
