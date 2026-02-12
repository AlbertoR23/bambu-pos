/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          emerald: {
            50: '#ecfdf3',
            100: '#d1fae5',
            200: '#a7f3d0',
            300: '#6ee7b7',
            400: '#34d399',
            500: '#00A651',
            600: '#059669',
            700: '#047857',
            800: '#065f46',
            900: '#064e3b',
          },
          bamboo: {
            light: '#00A651',
            DEFAULT: '#00843D',
            dark: '#00632E',
          }
        },
        fontFamily: {
          'sans': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
          'mono': ['JetBrains Mono', 'Fira Code', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        },
        animation: {
          'slide-in-right': 'slideInFromRight 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          'slide-in-left': 'slideInFromLeft 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          'slide-in-bottom': 'slideInFromBottom 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          'fade-in': 'fadeIn 0.2s ease-out',
          'scale-in': 'scaleIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          'bounce-in': 'bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
          'spin-slow': 'spin 8s linear infinite',
          'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
          'float': 'float 3s ease-in-out infinite',
        },
        keyframes: {
          slideInFromRight: {
            '0%': { transform: 'translateX(100%)', opacity: '0' },
            '100%': { transform: 'translateX(0)', opacity: '1' },
          },
          slideInFromLeft: {
            '0%': { transform: 'translateX(-100%)', opacity: '0' },
            '100%': { transform: 'translateX(0)', opacity: '1' },
          },
          slideInFromBottom: {
            '0%': { transform: 'translateY(100%)', opacity: '0' },
            '100%': { transform: 'translateY(0)', opacity: '1' },
          },
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          scaleIn: {
            '0%': { transform: 'scale(0.95)', opacity: '0' },
            '100%': { transform: 'scale(1)', opacity: '1' },
          },
          bounceIn: {
            '0%': { transform: 'scale(0.3)', opacity: '0' },
            '50%': { transform: 'scale(1.05)' },
            '70%': { transform: 'scale(0.9)' },
            '100%': { transform: 'scale(1)', opacity: '1' },
          },
          pulseGlow: {
            '0%, 100%': { 
              opacity: '1', 
              boxShadow: '0 0 0 0 rgba(0, 166, 81, 0.4)' 
            },
            '50%': { 
              opacity: '0.8', 
              boxShadow: '0 0 15px 5px rgba(0, 166, 81, 0.2)' 
            },
          },
          float: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-5px)' },
          },
        },
        boxShadow: {
          'glow': '0 0 20px rgba(0, 166, 81, 0.3)',
          'glow-lg': '0 0 30px rgba(0, 166, 81, 0.4)',
          'glow-sm': '0 0 10px rgba(0, 166, 81, 0.2)',
          'inner-glow': 'inset 0 0 20px rgba(0, 166, 81, 0.1)',
        },
        backgroundImage: {
          'gradient-bambu': 'linear-gradient(135deg, #00A651 0%, #00843D 50%, #00632E 100%)',
          'gradient-bambu-light': 'linear-gradient(135deg, #34d399 0%, #00A651 100%)',
          'gradient-dark': 'linear-gradient(180deg, rgba(10,10,10,0) 0%, #0a0a0a 100%)',
          'gradient-radial': 'radial-gradient(circle at center, rgba(0,166,81,0.1) 0%, transparent 70%)',
        },
      },
    },
    plugins: [],
  }