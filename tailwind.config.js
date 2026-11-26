/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        apple: {
          bg: '#F5F5F7',
          card: '#FFFFFF',
          text: '#1D1D1F',
          subtext: '#86868B',
          blue: '#0071E3',
          'blue-hover': '#0077ED',
          border: '#D2D2D7',
          'border-light': '#E5E5EA',
          dark: '#000000',
          'lost-bg': '#FEF2F2',
          'lost-text': '#B91C1C',
          'lost-border': '#FECACA',
          'found-bg': '#F0FDF4',
          'found-text': '#15803D',
          'found-border': '#BBF7D0',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif'
        ],
      },
      boxShadow: {
        'apple-subtle': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'apple-card': '0 4px 20px rgba(0, 0, 0, 0.06)',
        'apple-card-hover': '0 12px 32px rgba(0, 0, 0, 0.1)',
        'apple-modal': '0 20px 48px -10px rgba(0, 0, 0, 0.18)',
        'apple-dock': '0 10px 30px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        'apple-sm': '10px',
        'apple': '16px',
        'apple-lg': '22px',
        'apple-xl': '28px',
      },
      animation: {
        'radar-ping': 'radarPing 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'radar-spin': 'radarSpin 8s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
      keyframes: {
        radarPing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '70%, 100%': { transform: 'scale(2.2)', opacity: '0' }
        },
        radarSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      }
    },
  },
  plugins: [],
}
