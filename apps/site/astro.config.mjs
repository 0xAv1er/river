import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://hixav1er.github.io',
  base: '/river',
  output: 'static',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] }
})
