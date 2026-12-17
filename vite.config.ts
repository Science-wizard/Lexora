import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  // Static production build lands in docs/ — GitHub Pages serves main /docs.
  build: { outDir: 'docs', emptyOutDir: true },
})
