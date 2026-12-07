// Makes small WebP copies of the photos in public/photos, so the travel page
// doesn't ship multi-megabyte camera originals.
//
//   pnpm photos            # builds copies that are missing or older than their photo
//   pnpm photos --force    # rebuilds every copy
//
// Output: public/photos/optimized/<name>-<width>.webp
// Orientation from EXIF is applied, and no metadata (including GPS) is copied.
//
// Copies are centre-cropped to 3:2, the same region the travel gallery shows
// (base.css: aspect-ratio 3 / 2, object-fit: cover). If the gallery ever shows
// photos at their natural shape, set ASPECT to null and run with --force.
import { existsSync, statSync } from "node:fs";
import { mkdir, readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/photos";
const OUT = path.join(SRC, "optimized");
// Keep in sync with WIDTHS in src/pages/travels.astro.
const WIDTHS = [400, 800];
const ASPECT = 3 / 2;
const force = process.argv.includes("--force");

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

// Names that differ only in case are the same file on macOS.
const seen = new Map();
for (const file of files) {
  const key = path.parse(file).name.toLowerCase();
  if (seen.has(key)) {
    throw new Error(`${file} and ${seen.get(key)} would share output names`);
  }
  seen.set(key, file);
}

function upToDate(out, src) {
  if (!existsSync(out)) return false;
  const stat = statSync(out);
  return stat.size > 0 && stat.mtimeMs >= statSync(src).mtimeMs;
}

let made = 0;
for (const file of files) {
  const src = path.join(SRC, file);
  const name = path.parse(file).name;
  for (const width of WIDTHS) {
    const out = path.join(OUT, `${name}-${width}.webp`);
    if (!force && upToDate(out, src)) continue;
    // Write to a temporary file first, so an interrupted run never leaves a
    // half-written copy behind under the real name.
    const tmp = `${out}.tmp`;
    try {
      await sharp(src)
        .rotate()
        .resize(
          ASPECT
            ? {
                width,
                height: Math.round(width / ASPECT),
                fit: "cover",
                withoutEnlargement: true,
              }
            : { width, withoutEnlargement: true },
        )
        .webp({ quality: 78 })
        .toFile(tmp);
      await rename(tmp, out);
    } finally {
      await rm(tmp, { force: true });
    }
    made++;
  }
}

console.log(`${made} image(s) written to ${OUT}`);
