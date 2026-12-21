/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#201914',
        surface: '#2b211b',
        elevated: '#382b23',
        line: 'rgb(255 255 255 / 0.08)',
        'line-strong': 'rgb(255 255 255 / 0.14)',
        ink: {
          DEFAULT: '#fff5e6',
          secondary: '#e3cbaf',
          muted: '#cab49e',
          inverse: '#201914',
        },
        accent: {
          DEFAULT: '#ff5024',
          hi: '#ff8762',
          lo: '#ed461c',
        },
        support: '#e3cbaf',
        whatsapp: '#25d366',
        success: '#4ade80',
        danger: '#f87171',
      },
      fontFamily: {
        serif: ['var(--font-serif)'],
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      maxWidth: {
        container: 'var(--max-width)',
      },
      boxShadow: {
        glow: 'var(--shadow-glow)',
        card: 'var(--shadow-lg)',
      },
    },
  },
  plugins: [],
};
