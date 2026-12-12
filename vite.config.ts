import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Base matches the GitHub Pages project path for
// Geltrax69/1900s_NewsPaper_Style. Hash routing means every route is
// served from this single entry, so no SPA fallback rewrites are needed.
export default defineConfig({
  base: '/1900s_NewsPaper_Style/',
  plugins: [react(), tailwindcss()],
})
