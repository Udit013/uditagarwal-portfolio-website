/**
 * Case-study screenshots are added by hand, so this guards what ships:
 *  - every public/projects/*.webp must really be WebP (a renamed PNG once
 *    shipped at 486 KB as "snapcast.webp"),
 *  - each needs its PNG fallback, and
 *  - nothing is wider than the drawer can use or heavier than budget.
 *
 * The drawer shows screenshots at most 620 CSS px wide, so 1400 px covers
 * 2x screens. To prepare one:
 *   sips --resampleWidth 1400 shot.png --out shot.png
 *   cwebp -q 85 -m 6 -sharp_yuv shot.png -o shot.webp
 *
 * Run via `npm run check:images` (included in `npm run lint`).
 */
import { readdirSync, readFileSync } from 'node:fs'

const DIR = new URL('../public/projects/', import.meta.url)
const MAX_WIDTH = 1600
const MAX_WEBP_KB = 150

/** Width from a WebP header (lossy VP8, lossless VP8L, or extended VP8X). */
function webpWidth(b) {
  const chunk = b.toString('ascii', 12, 16)
  if (chunk === 'VP8 ') return b.readUInt16LE(26) & 0x3fff
  if (chunk === 'VP8L') return 1 + (((b[22] & 0x3f) << 8) | b[21])
  if (chunk === 'VP8X') return 1 + b.readUIntLE(24, 3)
  return null
}

const problems = []
const files = readdirSync(DIR)
for (const name of files.filter((f) => f.endsWith('.webp'))) {
  const b = readFileSync(new URL(name, DIR))
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') {
    problems.push(`${name} is not a WebP file (wrong format, probably a renamed image)`)
    continue
  }
  const w = webpWidth(b)
  if (w && w > MAX_WIDTH) problems.push(`${name} is ${w}px wide; resize to 1400px`)
  if (b.length > MAX_WEBP_KB * 1024) problems.push(`${name} is ${Math.round(b.length / 1024)} KB; budget is ${MAX_WEBP_KB} KB`)
  if (!files.includes(name.replace(/\.webp$/, '.png'))) problems.push(`${name} has no PNG fallback`)
}
for (const name of files.filter((f) => f.endsWith('.png'))) {
  const b = readFileSync(new URL(name, DIR))
  const w = b.readUInt32BE(16)
  if (w > MAX_WIDTH) problems.push(`${name} is ${w}px wide; resize to 1400px`)
  if (!files.includes(name.replace(/\.png$/, '.webp'))) problems.push(`${name} has no WebP twin`)
}

if (problems.length) {
  console.error('\n✗ Project screenshots need attention:\n')
  for (const p of problems) console.error('   ' + p)
  console.error('\n  See the instructions at the top of scripts/check-images.mjs.\n')
  process.exit(1)
}
console.log(`✓ ${files.filter((f) => f.endsWith('.webp')).length} project screenshots: real WebP, ≤ ${MAX_WIDTH}px, ≤ ${MAX_WEBP_KB} KB, with PNG fallbacks`)
