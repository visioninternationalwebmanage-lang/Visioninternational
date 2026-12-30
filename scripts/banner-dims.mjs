import sharp from 'sharp'
for (const f of ['banner-1.webp','banner-2.webp','banner-3.webp','banner-4.webp']) {
  const m = await sharp('public/banners/' + f).metadata()
  console.log(f, m.width + 'x' + m.height, 'ratio', (m.width / m.height).toFixed(3))
}
