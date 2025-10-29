
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        'theme-background': 'var(--theme-background)',
        'theme-card': 'var(--theme-card)',
        'theme-accent': 'var(--theme-accent)',
        'theme-secondary-accent': 'var(--theme-secondary-accent)',
        'theme-primary-text': 'var(--theme-primary-text)',
        'theme-secondary-text': 'var(--theme-secondary-text)',
        'theme-warn-error': 'var(--theme-warn-error)',
        'theme-success': 'var(--theme-success)',
        'theme-info': 'var(--theme-info)',
        'theme-dynamic-accent': 'var(--theme-dynamic-accent)',
        'theme-dynamic-text': 'var(--theme-dynamic-text)',
        'theme-dynamic-secondary-text': 'var(--theme-dynamic-secondary-text)',
      },
      boxShadow: {
        'soft-blue': 'var(--theme-shadow)',
      },
      gradientColorStops: {
        'theme-dynamic-from': 'var(--theme-dynamic-card-gradient-from)',
        'theme-dynamic-to': 'var(--theme-dynamic-card-gradient-to)',
        'theme-background-from': 'var(--theme-dynamic-background-gradient-from)',
        'theme-background-to': 'var(--theme-dynamic-background-gradient-to)',
      },
      backgroundColor: {
        'theme-background': 'var(--theme-background)',
      },
      animation: {
        'sunny-rays': 'sunny-rays var(--theme-dynamic-animation-speed) ease-in-out infinite',
        'rain-particles': 'rain-particles var(--theme-dynamic-animation-speed) linear infinite',
        'snow-flakes': 'snow-flakes var(--theme-dynamic-animation-speed) ease-in-out infinite',
        'stars': 'stars var(--theme-dynamic-animation-speed) ease-in-out infinite',
        'sunset-glow': 'sunset-glow var(--theme-dynamic-animation-speed) ease-in-out infinite',
        'subtle-clouds': 'subtle-clouds var(--theme-dynamic-animation-speed) ease-in-out infinite',
      },
      keyframes: {
        'sunny-rays': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.8' },
        },
        'rain-particles': {
          '0%': { transform: 'translateY(-100vh)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'snow-flakes': {
          '0%': { transform: 'translateY(-10px) rotate(0deg)' },
          '100%': { transform: 'translateY(10px) rotate(360deg)' },
        },
        'stars': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'sunset-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'subtle-clouds': {
          '0%': { transform: 'translateX(-10px)' },
          '100%': { transform: 'translateX(10px)' },
        },
      },
    },
  },
  plugins: [],
}
