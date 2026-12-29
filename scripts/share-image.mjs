// Draws public/share.png, the picture that link previews show, from scripts/share.svg.
import sharp from 'sharp';

const file = (path) => new URL(path, import.meta.url).pathname;
await sharp(file('share.svg')).png({ palette: true }).toFile(file('../public/share.png'));
