import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Configurable base path for static hosting (e.g. GitHub Pages)
  base: process.env.VITE_BASE_PATH || '/',
})
