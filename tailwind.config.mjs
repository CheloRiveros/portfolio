/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        display: ['"Chakra Petch"', 'Geist', 'sans-serif'],
        mono: ['"Martian Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0a0704',
          900: '#110b07',
          800: '#1a120a',
          700: '#2e2112',
          600: '#4a3518',
        },
        bone: { DEFAULT: '#ede4d3', dim: '#b3a792', faint: '#8f8370' },
        amber: { DEFAULT: '#ffae3b', soft: '#ffc672', deep: '#c47a12', dim: '#b07a33' },
        hot: '#ff5a36',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
