/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta limpa 100% alinhada à logo (Preto, Branco e Cinzas Neutros)
        canvas: '#FFFFFF',
        surface: '#FFFFFF',
        stone: '#F5F5F5',
        'stone-deep': '#E5E5E5',
        obsidian: '#111111',
        charcoal: '#1C1C1C',
        brand: {
          DEFAULT: '#111111',
          hover: '#262626',
          soft: '#F4F4F5',
          muted: '#A3A3A3',
        },
        ink: {
          DEFAULT: '#111111',
          muted: '#525252',
          subtle: '#737373',
        },
        line: {
          DEFAULT: '#E5E5E5',
          dark: 'rgba(255, 255, 255, 0.14)',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 26px -12px rgba(17, 17, 17, 0.08)',
        elevated: '0 22px 54px -18px rgba(17, 17, 17, 0.16)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
