// Adds a new journal entry from a photo.
//
//   npm run new -- ~/Pictures/IMG_1234.jpg "Title of the entry"
//   npm run new -- ~/Pictures/IMG_1234.jpg "Title" 2026-12-08
//
// Copies the photo into photos/ and creates the matching .md file,
// ready for you to write the description.
import fs from 'node:fs';
import path from 'node:path';

const [src, title, dateArg] = process.argv.slice(2);
if (!src || !title) {
  console.error('Usage: npm run new -- <photo file> "<title>" [YYYY-MM-DD]');
  process.exit(1);
}
if (!fs.existsSync(src)) {
  console.error(`Photo not found: ${src}`);
  process.exit(1);
}
const date = dateArg ?? new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error('Date must look like 2026-12-08');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'entry';
const ext = path.extname(src).toLowerCase() || '.jpg';
const name = `${date}-${slug}`;
const photosDir = path.join(import.meta.dirname, '..', 'photos');
const imageOut = path.join(photosDir, name + ext);
const mdOut = path.join(photosDir, name + '.md');
if (fs.existsSync(mdOut)) {
  console.error(`An entry already exists: ${mdOut}`);
  process.exit(1);
}
fs.copyFileSync(src, imageOut);
fs.writeFileSync(
  mdOut,
  `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\nimage: ./${name + ext}\n---\nWrite a short description here.\n`,
);
console.log(`Created photos/${name}.md and photos/${name + ext}`);
console.log('Open the .md file to write your description, then commit and push.');
