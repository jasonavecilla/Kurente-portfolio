import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'

const pages = ['portfolio.html', 'tools.html', 'recomono.html']

export default defineConfig({
  plugins: [react(), { name: 'copy-pages', closeBundle: () => pages.forEach(f => copyFileSync(f, `dist/${f}`)) }],
})
