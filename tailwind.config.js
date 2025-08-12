/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#FAFBFB',
        accent1: '#EDEDED',
        accent2: '#2B2B2B',
        highlight: '#4F8A8B', // Muted teal
        'warm-ochre': '#C4956C',
      },
      fontFamily: {
        'heading': ['Sora', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'rhythm': '24px',
        'rhythm-lg': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
    },
  },
  plugins: [],
} 