/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'display': '-0.03em',
        'subheading': '-0.02em',
      },
      lineHeight: {
        'display': '1.1',
      },
      colors: {
        bartoon: {
          base: '#09090b',         // Pure dark foundation
          void: '#000000',         // True black
          surface: '#121215',      // Bento card background
          'surface-glass': 'rgba(18, 18, 21, 0.75)',
          'surface-hover': '#16161a',
          widget: '#18181b',       // Inner nested widget
          'widget-glass': 'rgba(24, 24, 27, 0.85)',
          'widget-from': '#1c1c21',
          'widget-to': '#121215',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-active': 'rgba(99, 102, 241, 0.4)',
          'border-hover': 'rgba(255, 255, 255, 0.16)',
          accent: '#6366f1',       // Electric Indigo
          'accent-hover': '#4f46e5',
          'accent-glow': 'rgba(99, 102, 241, 0.35)',
          metric: '#10b981',       // Metric Gain Emerald
          'metric-glow': 'rgba(16, 185, 129, 0.25)',
          sky: '#38bdf8',          // Informational Sky Blue
          'sky-glow': 'rgba(56, 189, 248, 0.25)',
          muted: '#a1a1aa',        // Zinc 400
          subtle: '#71717a',       // Zinc 500
        },
      },
      borderRadius: {
        'bento': '1.5rem',         // 24px (rounded-3xl)
        'bento-sm': '1rem',        // 16px (rounded-2xl)
        'widget': '0.75rem',       // 12px (rounded-xl)
      },
      boxShadow: {
        'bento-glow': '0 0 50px -12px rgba(99, 102, 241, 0.12)',
        'bento-glow-lg': '0 0 70px -10px rgba(99, 102, 241, 0.25)',
        'bento-glass': '0 20px 40px -15px rgba(0, 0, 0, 0.7), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'pill-active': '0 0 20px -3px rgba(99, 102, 241, 0.45)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'spring-smooth': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
