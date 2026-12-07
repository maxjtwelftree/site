// Makes small WebP copies of the photos in public/photos, so the travel page
// doesn't ship multi-megabyte camera originals.
//
//   pnpm photos            # only builds copies that are missing
//   pnpm photos --force    # rebuilds every copy
//
// Output: public/photos/optimized/<name>-<width>.webp
// Orientation from EXIF is applied, and no metadata (including GPS) is copied.
import { existsSync } from "node:fs";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/photos";
const OUT = path.join(SRC, "optimized");
// Keep in sync with WIDTHS in src/pages/travels.astro.
const WIDTHS = [400, 800];
const force = process.argv.includes("--force");

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
const seen = new Map();
for (const file of files) {
  const name = path.parse(file).name;
  if (seen.has(name)) {
    throw new Error(`${file} and ${seen.get(name)} would share output names`);
  }
  seen.set(name, file);
}

let made = 0;
for (const file of files) {
  const name = path.parse(file).name;
  for (const width of WIDTHS) {
    const out = path.join(OUT, `${name}-${width}.webp`);
    if (!force && existsSync(out)) continue;
    await sharp(path.join(SRC, file))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out);
    made++;
  }
}

console.log(`${made} image(s) written to ${OUT}`);
