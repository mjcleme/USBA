import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'usba-blue': '#003f87',
        'usba-light-blue': '#4a90e2',
        'usba-gold': '#fdb913',
      },
    },
  },
  plugins: [],
}
export default config
