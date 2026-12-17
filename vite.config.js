import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import process from 'node:process'

// The site is deployed to two hosts that serve it from different paths:
//   GitHub Pages -> https://johnthebelovedcoder.github.io/DesignEngineer/
//   Vercel       -> https://design-engineer-ten.vercel.app/
// Vercel sets VERCEL=1 during its build, so the base is picked automatically
// and neither deploy needs its own command. Everything downstream follows
// import.meta.env.BASE_URL, including React Router's basename.
const base = process.env.VERCEL ? '/' : '/DesignEngineer/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
  ],
})
