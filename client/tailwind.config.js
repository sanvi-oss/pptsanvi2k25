/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-dark': '#1B1A17',
        'accent-gold': '#F0A500',
        'text-light': '#FFFFFF',
        'gold-hover': '#d48f00',
        'canvas-white': '#FFFFFF',
        primary: {
          50: '#fef7e0',
          100: '#fdecc4',
          200: '#fbd788',
          300: '#f9c74f',
          400: '#f8b500',
          500: '#F0A500',
          600: '#d48f00',
          700: '#b87900',
          800: '#9c6500',
          900: '#7d5200',
        },
      },
      boxShadow: {
        'gold': '0 4px 12px rgba(240, 165, 0, 0.15)',
        'gold-strong': '0 8px 25px rgba(240, 165, 0, 0.3)',
        'gold-glow': '0 0 20px rgba(240, 165, 0, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-in-left': 'slideInLeft 1s ease-out',
        'slide-in-right': 'slideInRight 1s ease-out',
        'slide-in-up': 'slideInUp 1s ease-out',
        'zoom-in': 'zoomIn 0.8s ease-out',
        'bounce-in': 'bounceIn 1s ease-out',
        'hover-scale': 'hoverScale 0.2s ease',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideInLeft: {
          'from': { transform: 'translateX(-100%)' },
          'to': { transform: 'translateX(0)' },
        },
        slideInRight: {
          'from': { transform: 'translateX(100%)' },
          'to': { transform: 'translateX(0)' },
        },
        slideInUp: {
          'from': { transform: 'translateY(100%)' },
          'to': { transform: 'translateY(0)' },
        },
        zoomIn: {
          'from': { transform: 'scale(0)' },
          'to': { transform: 'scale(1)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        hoverScale: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.02)' },
        },
      }
    },
  },
  plugins: [],
}