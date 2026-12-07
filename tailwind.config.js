/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF8F5',
        ink: '#171717',
        stone: '#EDE7DF',
        bronze: '#B58B63',
        copy: '#292524',
        muted: '#77716B',
        line: '#E7E0D8',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(41, 37, 36, 0.08)',
        card: '0 8px 30px rgba(41, 37, 36, 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
