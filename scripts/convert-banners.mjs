import sharp from 'sharp'
import { readdirSync } from 'fs'
import { join } from 'path'

const dir = 'public/banners'
const files = readdirSync(dir).filter(f => /\.(png|jpe?g)$/i.test(f))
for (const f of files) {
  const src = join(dir, f)
  const base = f.replace(/\.(png|jpe?g)$/i, '')
  const dst = join(dir, `${base}.webp`)
  await sharp(src).webp({ quality: 82, effort: 6 }).toFile(dst)
  console.log(`Converted ${f} -> ${base}.webp`)
}
