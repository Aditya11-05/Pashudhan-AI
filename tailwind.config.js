/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)', // neutral gray
        input: 'var(--color-input)', // pure white
        ring: 'var(--color-ring)', // deep forest green
        background: 'var(--color-background)', // warm off-white
        foreground: 'var(--color-foreground)', // deep charcoal
        primary: {
          DEFAULT: 'var(--color-primary)', // deep forest green
          foreground: 'var(--color-primary-foreground)', // white
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // rich earth brown
          foreground: 'var(--color-secondary-foreground)', // white
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // clear red
          foreground: 'var(--color-destructive-foreground)', // white
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // light gray
          foreground: 'var(--color-muted-foreground)', // medium gray
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // golden wheat
          foreground: 'var(--color-accent-foreground)', // deep charcoal
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // pure white
          foreground: 'var(--color-popover-foreground)', // deep charcoal
        },
        card: {
          DEFAULT: 'var(--color-card)', // pure white
          foreground: 'var(--color-card-foreground)', // deep charcoal
        },
        success: {
          DEFAULT: 'var(--color-success)', // vibrant green
          foreground: 'var(--color-success-foreground)', // white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // amber orange
          foreground: 'var(--color-warning-foreground)', // white
        },
        error: {
          DEFAULT: 'var(--color-error)', // clear red
          foreground: 'var(--color-error-foreground)', // white
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        agricultural: '0 1px 3px rgba(0, 0, 0, 0.1)',
        'agricultural-lg': '0 4px 6px rgba(0, 0, 0, 0.1)',
      },
      transitionDuration: {
        agricultural: '200ms',
        'agricultural-slow': '300ms',
      },
      transitionTimingFunction: {
        agricultural: 'ease-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}