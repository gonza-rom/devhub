/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFFFFF',   // Blanco puro como acento principal
          dark: '#E5E5E5',      // Gris muy claro (hover)
          light: '#F5F5F5',     // Blanco casi puro
        },
        dark: {
          DEFAULT: '#0A0A0A',     // Negro profundo (fondo principal)
          secondary: '#141414',   // Negro un poco más claro
          tertiary: '#262626',    // Gris oscuro (bordes, separadores)
        },
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk Variable', 'Space Grotesk', 'Inter Variable', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
