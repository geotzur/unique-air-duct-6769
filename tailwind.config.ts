import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary:        '#7E22CE',   // designConfig.colors.primary
        'primary-light': '#F3E8FF',  // designConfig.colors.primaryLight
        'primary-dark':  '#581C87',  // designConfig.colors.primaryDark
        secondary:      '#A78BFA',   // designConfig.colors.secondary
        accent:         '#22C55E',   // designConfig.colors.accent
        background:     '#FFFFFF',   // designConfig.colors.background
        surface:        '#F6F4F8',   // designConfig.colors.surface
        'surface-dark': '#130B26',   // designConfig.colors.surfaceDark
        'text-primary': '#1B1128',   // designConfig.colors.textPrimary
        'text-secondary': '#6B5B7B', // designConfig.colors.textSecondary
        'text-light':   '#FFFFFF',   // designConfig.colors.textLight
        border:         '#E8E4ED',   // designConfig.colors.border
      },
      fontFamily: {
        heading: ['Rubik', 'sans-serif'],
        body:    ['Figtree', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float-slow 10s ease-in-out infinite alternate',
        'ken-burns': 'kenBurns 14s ease-in-out forwards',
        'cta-pulse': 'ctaPulse 2.5s ease-in-out infinite',
        'gradient-drift': 'gradientDrift 12s ease-in-out infinite alternate',
      },
      keyframes: {
        'float-slow': {
          '0%': { transform: 'translateY(-6px)' },
          '100%': { transform: 'translateY(6px)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1.0)' },
          '100%': { transform: 'scale(1.08)' },
        },
        ctaPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(34,197,94,0)' },
        },
        gradientDrift: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      boxShadow: {
        'brand-sm': '0 1px 3px 0 rgba(19, 11, 38, 0.06)',
        'brand-md': '0 4px 12px -1px rgba(19, 11, 38, 0.08)',
        'brand-lg': '0 12px 28px -5px rgba(19, 11, 38, 0.12)',
        'brand-xl': '0 20px 40px -8px rgba(19, 11, 38, 0.18)',
      },
      borderRadius: {
        'brand': '0.75rem',
        'brand-lg': '1rem',
        'brand-xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
export default config;
