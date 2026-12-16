/** Configuración de Tailwind para compilar assets/styles.css.
 *  Regenerar después de cambiar clases en los HTML:
 *    npx tailwindcss@3 -i tailwind.input.css -o assets/styles.css --minify
 */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08090B', 900: '#0E0F12', 800: '#15171B', 700: '#1C1F25',
          600: '#262A31', 500: '#3A3F48', 400: '#5A6069', 300: '#8A8F98',
          200: '#B8BCC4', 100: '#E4E6EA',
        },
        amber: {
          DEFAULT: '#F4B400', 400: '#FFC52B', 500: '#F4B400',
          600: '#D49600', 700: '#A87600',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { tightest: '-0.04em' },
    },
  },
  plugins: [],
};
