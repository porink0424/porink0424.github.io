import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        fg: {
          DEFAULT: '#18181b',
          muted: '#52525b',
          subtle: '#a1a1aa',
        },
        bg: {
          DEFAULT: '#ffffff',
          subtle: '#fafafa',
        },
        line: '#e4e4e7',
        accent: {
          DEFAULT: '#2563eb',
          hover: '#1d4ed8',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-noto-sans-jp)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
