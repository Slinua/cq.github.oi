/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans SC"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#FDF2F3',
          100: '#FCE5E7',
          200: '#F9CCD0',
          300: '#F5A3AA',
          400: '#EE717C',
          500: '#E63946',
          600: '#D3212F',
          700: '#B01A27',
          800: '#921A25',
          900: '#7C1A24',
          950: '#430A0F',
        },
        secondary: {
          50: '#EFFDFF',
          100: '#DEF9FF',
          200: '#B6F3FF',
          300: '#78E9FF',
          400: '#48CAE4',
          500: '#21AEC8',
          600: '#178CA5',
          700: '#166F85',
          800: '#175C6D',
          900: '#184C5C',
          950: '#083240',
        },
        neutral: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
          950: '#030712',
        },
      },
      backgroundImage: {
        'hero-pattern': "url('https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg?auto=compress&cs=tinysrgb&w=1600')",
      },
    },
  },
  plugins: [],
};