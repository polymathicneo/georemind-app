/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366f1', // Indigo 500
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#ec4899', // Pink 500
          foreground: '#ffffff',
        },
        background: '#0f172a', // Slate 900
        foreground: '#f8fafc', // Slate 50
        card: '#1e293b', // Slate 800
        'card-foreground': '#f8fafc',
        muted: '#334155', // Slate 700
        'muted-foreground': '#94a3b8', // Slate 400
        accent: '#8b5cf6', // Violet 500
        'accent-foreground': '#ffffff',
        destructive: '#ef4444', // Red 500
        'destructive-foreground': '#ffffff',
        border: '#334155', // Slate 700
        input: '#334155', // Slate 700
        ring: '#6366f1', // Indigo 500
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
