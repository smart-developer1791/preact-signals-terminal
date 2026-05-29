/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'terminal-bg': '#0f172a',
        'terminal-panel': '#1e293b',
        'terminal-border': '#334155',
        'bid': '#10b981',
        'bid-bg': 'rgba(16, 185, 129, 0.1)',
        'ask': '#ef4444',
        'ask-bg': 'rgba(239, 68, 68, 0.1)',
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', "Liberation Mono", "Courier New", 'monospace'],
      },
      animation: {
        marquee: 'marquee 100s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
