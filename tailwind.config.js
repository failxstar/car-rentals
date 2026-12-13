/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#07080A',
        graphite: '#111317',
        slateMetal: '#191C22',
        champagne: {
          50: '#FBF7EC',
          100: '#F4EBD1',
          200: '#E8D5A3',
          300: '#DFC37E',
          400: '#D6B46C',
          500: '#C59B47',
          600: '#A37B31',
          700: '#7C5C24',
        },
        ivory: '#F4F2ED',
        ash: '#9A9FA8',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
