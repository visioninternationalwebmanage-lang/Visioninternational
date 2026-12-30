import sharp from 'sharp'
import { existsSync } from 'fs'
const src = 'public/logo.png'
const dst = 'public/logo.webp'
if (existsSync(src)) {
  await sharp(src).webp({ quality: 92 }).toFile(dst)
  console.log('Converted public/logo.png -> public/logo.webp')
} else {
  console.log('No public/logo.png ? skipping conversion')
}
