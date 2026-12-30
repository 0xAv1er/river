import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://0xav1er.github.io',
  base: '/river',
  output: 'static',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] }
})
