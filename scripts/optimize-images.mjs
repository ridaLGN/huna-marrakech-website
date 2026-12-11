// Image pipeline for the HUNA website.
//
// Put original photos in images-src/<group>/<name>.(jpg|jpeg|png|webp|avif)
// then run `npm run images`. For every photo it writes responsive
// AVIF + WebP files to public/images/<group>/ and records sizes and a tiny
// blur preview in src/data/images.generated.json.
//
// To replace a temporary photo with a real HUNA photo: drop the new file in
// images-src/huna/ (any name) and point the slot to it in src/content/site.ts.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const SRC = path.join(ROOT, 'images-src');
const OUT = path.join(ROOT, 'public', 'images');
const MANIFEST = path.join(ROOT, 'src', 'data', 'images.generated.json');
const WIDTHS = [480, 800, 1200, 1800, 2400];
const EXT = /\.(jpe?g|png|webp|avif)$/i;

const manifest = {};
for (const group of fs.readdirSync(SRC)) {
  const dir = path.join(SRC, group);
  if (!fs.statSync(dir).isDirectory()) continue;
  fs.mkdirSync(path.join(OUT, group), { recursive: true });
  for (const file of fs.readdirSync(dir).filter((f) => EXT.test(f))) {
    const name = file.replace(EXT, '');
    const input = path.join(dir, file);
    const { width, height } = await sharp(input).rotate().metadata();
    let widths = WIDTHS.filter((w) => w <= width);
    if (!widths.length || widths[widths.length - 1] < width) widths.push(width);
    widths = [...new Set(widths)].slice(-5);
    for (const w of widths) {
      const base = path.join(OUT, group, `${name}-${w}`);
      const pipe = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
      if (!fs.existsSync(base + '.webp')) await pipe.clone().webp({ quality: 80 }).toFile(base + '.webp');
      if (!fs.existsSync(base + '.avif')) await pipe.clone().avif({ quality: 55, effort: 4 }).toFile(base + '.avif');
    }
    const blur = await sharp(input).rotate().resize(16).webp({ quality: 40 }).toBuffer();
    manifest[`${group}/${name}`] = {
      src: `/images/${group}/${name}`,
      width,
      height,
      widths,
      blur: `data:image/webp;base64,${blur.toString('base64')}`,
    };
    console.log(`✓ ${group}/${name} (${width}×${height}) → ${widths.join(', ')}`);
  }
}
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`\n${Object.keys(manifest).length} images written to public/images`);
