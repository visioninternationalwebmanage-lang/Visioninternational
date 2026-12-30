import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seoFiles from 'vite-plugin-seo-files'

export default defineConfig({
  plugins: [
    react(),
    seoFiles({
      siteUrl: 'https://visioninternationalco.in',
      generateSitemap: true,
      generateRobots: true,
      routesFile: 'src/routes-list.js',
      disallow: ['/admin']
    })
  ],
  build: {
    target: 'esnext',
    sourcemap: false,
    chunkSizeWarningLimit: 1000
  }
})
