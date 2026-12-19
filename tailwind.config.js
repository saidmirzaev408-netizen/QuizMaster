/** @type {import('tailwindcss').Config} */
export default {
  // Enable class-based Dark Mode (<html class="dark">)
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef1fb',
          100: '#dce2f7',
          500: '#4959c4',
          600: '#3B4CB8', // Exact royal indigo from QUIZIGO reference screenshot
          700: '#2f3e9e',
          800: '#1e286b',
          900: '#161d4f',
        },
      },
    },
  },
  plugins: [],
};
