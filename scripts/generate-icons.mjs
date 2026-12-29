import { mkdir, copyFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'public/logos/gamefix-bets-logo.png')
const iconsDir = path.join(root, 'public/icons')
const publicDir = path.join(root, 'public')

const sizes = [16, 32, 48, 72, 96, 128, 144, 152, 167, 180, 192, 256, 384, 512]

async function squareIcon(size, dest) {
  const pad = Math.round(size * 0.08)
  const inner = size - pad * 2
  const logo = await sharp(source)
    .resize(inner, inner, { fit: 'contain', background: { r: 11, g: 11, b: 15, alpha: 1 } })
    .png()
    .toBuffer()

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 11, g: 11, b: 15, alpha: 1 },
    },
  })
    .composite([{ input: logo, gravity: 'centre' }])
    .png()
    .toFile(dest)
}

await mkdir(iconsDir, { recursive: true })

for (const size of sizes) {
  await squareIcon(size, path.join(iconsDir, `icon-${size}.png`))
}

await squareIcon(180, path.join(publicDir, 'apple-touch-icon.png'))
await squareIcon(32, path.join(publicDir, 'favicon-32.png'))
await squareIcon(512, path.join(iconsDir, 'maskable-512.png'))
await copyFile(path.join(iconsDir, 'icon-512.png'), path.join(publicDir, 'icon-512.png'))

console.log(`Generated ${sizes.length} GameFix icons from the official Bets shield.`)
