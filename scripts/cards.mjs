// Draws the pictures that link previews show, public/cards/*.png, from scripts/cards/*.svg, 1200 by 630.
// Apps remember a picture by its address, so give a changed one a new name.
import { mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const folder = (path) => new URL(path, import.meta.url).pathname;
mkdirSync(folder('../public/cards'), { recursive: true });
for (const name of readdirSync(folder('cards'))) {
  await sharp(folder(`cards/${name}`)).png({ palette: true }).toFile(folder(`../public/cards/${name.replace('.svg', '.png')}`));
}
