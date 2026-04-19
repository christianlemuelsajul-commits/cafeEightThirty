/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
      },
    },
    extend: {
      colors: {
        espresso: '#4b2e24',
        mocha: '#6f4e37',
        caramel: '#b68458',
        oat: '#ead8c0',
        cream: '#f7efe5',
        sand: '#d8bea3',
        cocoa: '#2f1d18',
      },
      fontFamily: {
        body: ['Manrope', 'sans-serif'],
        display: ['"DM Serif Display"', 'serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(75, 46, 36, 0.14)',
        lift: '0 25px 45px rgba(47, 29, 24, 0.16)',
      },
      backgroundImage: {
        'coffee-glow':
          'radial-gradient(circle at top, rgba(247,239,229,0.9), rgba(247,239,229,0.3) 45%, transparent 75%)',
      },
    },
  },
  plugins: [],
}
