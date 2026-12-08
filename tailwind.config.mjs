/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      // Cores do sistema de tokens. Resolvem para custom properties definidas em
      // src/styles/global.css. As que têm canal RGB aceitam opacidade (ex.: text-areia/60).
      colors: {
        tinta: 'rgb(var(--tinta-rgb) / <alpha-value>)',
        mare: 'rgb(var(--mare-rgb) / <alpha-value>)',
        'mare-forte': 'var(--mare-forte)',
        respingo: 'rgb(var(--respingo-rgb) / <alpha-value>)',
        concreto: 'var(--concreto)',
        bruma: 'var(--bruma)',
        areia: 'rgb(var(--areia-rgb) / <alpha-value>)',
        papel: 'var(--papel)',
        linha: 'var(--linha)',
        'linha-forte': 'var(--linha-forte)',
      },
      borderColor: {
        DEFAULT: 'var(--linha)',
      },
      borderRadius: {
        card: '22px',
        btn: '14px',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        wrap: '1200px',
        prose65: '65ch',
      },
      letterSpacing: {
        ref: '0.08em',
      },
    },
  },
  plugins: [],
};
