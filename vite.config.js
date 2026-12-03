// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages publica em /programa_metas/; a Vercel publica na raiz do domínio.
// A Vercel define VERCEL=1 durante o build, então o caminho base é escolhido sozinho.
const base = process.env.VERCEL ? '/' : '/programa_metas/'

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: 'dist'
  }
})
