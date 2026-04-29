import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050816',
        surface: '#0f172a',
        border: '#1e293b',
        primary: '#7c3aed',
        accent: '#22c55e',
      },
      boxShadow: {
        glow: '0 10px 30px rgba(124, 58, 237, 0.18)',
      },
    },
  },
  plugins: [],
};

export default config;
