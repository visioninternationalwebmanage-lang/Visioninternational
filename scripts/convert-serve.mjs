import sharp from 'sharp'
import { existsSync } from 'fs'
import { join } from 'path'

const srcDir = process.argv[2]
const outDir = process.argv[3]

for (let i = 1; i <= 4; i++) {
  const candidates = [`serve-${i}.png`, `serve-${i}.jpg`, `serve-${i}.jpeg`]
  let src = null
  for (const c of candidates) {
    const p = join(srcDir, c)
    if (existsSync(p)) { src = p; break }
  }
  const dst = join(outDir, `serve-${i}.webp`)
  if (src) {
    await sharp(src).webp({ quality: 85, effort: 6 }).toFile(dst)
    console.log(`Converted ${src} -> ${dst}`)
  } else {
    console.log(`NOT FOUND: serve-${i}.png/.jpg/.jpeg in ${srcDir}`)
  }
}
