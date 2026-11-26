/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        philips: {
          blue: '#0066A1',
          darkBlue: '#002C6C',
          lightBlue: '#E6F0F8',
          accent: '#0B82C5',
          gold: '#FFB800',
          danger: '#E53E3E',
          success: '#2E7D32',
          warning: '#ED6C02',
          card: '#FFFFFF',
          bg: '#F4F7FB'
        }
      }
    },
  },
  plugins: [],
}
