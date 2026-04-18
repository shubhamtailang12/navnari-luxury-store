/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf4f4',
          100: '#fbe9e9',
          200: '#f7d6d6',
          300: '#f1b8b8',
          400: '#e78e8e',
          500: '#d96161',
          600: '#c44343',
          700: '#a33535',
          800: '#872f2f',
          900: '#712b2b',
        },
        secondary: {
          50: '#f4f7f6',
          100: '#e5edeb',
          200: '#ceddd8',
          300: '#abc4bc',
          400: '#82a599',
          500: '#64887b',
          600: '#4e6d62',
          700: '#415851',
          800: '#384943',
          900: '#303e3a',
        },
        pastel: {
          pink: '#fce4ec',
          lavender: '#f3e5f5',
          sage: '#f1f8e9',
          ivory: '#fff9f0',
          blue: '#e1f5fe',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
