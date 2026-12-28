import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'public/logos/gamefix-bets-logo.png')
const bg = { r: 11, g: 11, b: 15, alpha: 1 }

async function squareIcon(size, dest, padRatio = 0.1) {
  const pad = Math.round(size * padRatio)
  const inner = Math.max(1, size - pad * 2)
  const logo = await sharp(source)
    .resize(inner, inner, { fit: 'contain', background: bg })
    .png()
    .toBuffer()

  await mkdir(path.dirname(dest), { recursive: true })
  await sharp({
    create: { width: size, height: size, channels: 4, background: bg },
  })
    .composite([{ input: logo, gravity: 'centre' }])
    .png()
    .toFile(dest)
}

async function splash(width, height, dest) {
  const logoSize = Math.round(Math.min(width, height) * 0.38)
  const logo = await sharp(source)
    .resize(logoSize, logoSize, { fit: 'contain', background: bg })
    .png()
    .toBuffer()

  await mkdir(path.dirname(dest), { recursive: true })
  await sharp({
    create: { width, height, channels: 4, background: bg },
  })
    .composite([{ input: logo, gravity: 'centre' }])
    .png()
    .toFile(dest)
}

const androidIcons = [
  ['mipmap-mdpi', 48, 108],
  ['mipmap-hdpi', 72, 162],
  ['mipmap-xhdpi', 96, 216],
  ['mipmap-xxhdpi', 144, 324],
  ['mipmap-xxxhdpi', 192, 432],
]

for (const [folder, launcher, foreground] of androidIcons) {
  const dir = path.join(root, 'android/app/src/main/res', folder)
  await squareIcon(launcher, path.join(dir, 'ic_launcher.png'))
  await squareIcon(launcher, path.join(dir, 'ic_launcher_round.png'))
  await squareIcon(foreground, path.join(dir, 'ic_launcher_foreground.png'), 0.22)
}

const splashes = [
  ['drawable', 480, 800],
  ['drawable-port-mdpi', 320, 480],
  ['drawable-port-hdpi', 480, 800],
  ['drawable-port-xhdpi', 720, 1280],
  ['drawable-port-xxhdpi', 960, 1600],
  ['drawable-port-xxxhdpi', 1280, 1920],
  ['drawable-land-mdpi', 480, 320],
  ['drawable-land-hdpi', 800, 480],
  ['drawable-land-xhdpi', 1280, 720],
  ['drawable-land-xxhdpi', 1600, 960],
  ['drawable-land-xxxhdpi', 1920, 1280],
]

for (const [folder, width, height] of splashes) {
  await splash(width, height, path.join(root, 'android/app/src/main/res', folder, 'splash.png'))
}

await squareIcon(1024, path.join(root, 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png'), 0.08)
await splash(2732, 2732, path.join(root, 'ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732.png'))
await splash(2732, 2732, path.join(root, 'ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732-1.png'))
await splash(2732, 2732, path.join(root, 'ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732-2.png'))

console.log('Generated Android and iOS icons/splash screens from the official GameFix shield.')
