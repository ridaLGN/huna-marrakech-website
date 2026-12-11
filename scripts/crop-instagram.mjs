// Crops real HUNA photos out of Instagram profile screenshots (reference material).
// Usage: node scripts/crop-instagram.mjs <screenshotsDir> <outDir>
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';
const [dir, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const S = (t) => path.join(dir, `Capture d'écran 2026-12-11 ${t}.png`);
// [file, colEdges, rowEdges, names per row]
const sheets = [
  [S('153440'), [22,302,583,864,1145,1424], [17,390,764], [
    ['pancakes-bacon','coffee-break-530','huna-melt','moroccan-breakfast','drinks-grid'],
    ['walnut-cake','interior-guest','banana-bread','matcha-tiles','bagel-matcha']]],
  [S('152934'), [64,344,625,906,1187,1466], [463,835], [
    ['sign','dalgona','storefront','tables-top','entrance-guest']]],
  [S('152946'), [243,523,804,1085,1365,1644], [234,605,979], [
    ['iced-matcha','sesame-ube',null,null,null],
    [null,'tarts','latte-pour','counter-lamp','matcha-cappuccino']]],
  [S('153000'), [103,383,664,945,1225], [449,821], [
    ['iced-water','soon',null,'brand-coffee-brunch-more']]],
];
for (const [file, cols, rows, names] of sheets) {
  for (let r = 0; r < rows.length - 1; r++) for (let c = 0; c < cols.length - 1; c++) {
    const name = names[r]?.[c]; if (!name) continue;
    const i = 3; // inset to drop borders/overlay icons edges
    const t = 30; // removes the carousel/reel icon in the top-right corner
    const left = cols[c] + i, top = rows[r] + t, width = cols[c+1] - cols[c] - i - t, height = rows[r+1] - rows[r] - t - i;
    await sharp(file).extract({ left, top, width, height }).webp({ quality: 90 }).toFile(path.join(out, name + '.webp'));
  }
}
console.log('done', fs.readdirSync(out).length);
