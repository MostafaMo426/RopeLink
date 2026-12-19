import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        surface: 'var(--surface)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        border: 'var(--border)',
        'theme-text': 'var(--text)',
        primary: 'var(--text)',
        muted: 'var(--muted-text)',
        'on-accent': 'var(--accent-contrast)',
        'on-surface': 'var(--text)',
        'muted-text': 'var(--muted-text)',
        'theme-accent': 'var(--accent)',
        'accent-contrast': 'var(--accent-contrast)',
        danger: 'var(--danger)',
        success: 'var(--success)',
        industrial: {
          950: '#07090E',
          900: '#0B0F17',
          850: '#101725',
          800: '#161F30',
          700: '#23314A',
          600: '#344666',
          500: '#4D6285',
        },
        safety: {
          amber: '#F59E0B',
          'amber-hover': '#D97706',
          'amber-light': '#FEF3C7',
          yellow: '#EAB308',
          orange: '#EA580C',
        },
        accent: {
          cyan: '#06B6D4',
          emerald: '#10B981',
          blue: '#2563EB',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'IBM Plex Sans Arabic', 'Tajawal', 'sans-serif'],
      },
      boxShadow: {
        'amber-glow': '0 0 25px -5px rgba(245, 158, 11, 0.35)',
        'cyan-glow': '0 0 25px -5px rgba(6, 182, 212, 0.35)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
