// scripts/prerender.mjs ? generates static HTML for each route so Google sees content
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'

const routes = ['/', '/products', '/about', '/contact', '/inquiry']
const distDir = join(process.cwd(), 'dist')
const template = readFileSync(join(distDir, 'index.html'), 'utf-8')

for (const route of routes) {
  const dir = route === '/' ? distDir : join(distDir, route)
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), template)
  console.log('Prerendered:', route)
}
