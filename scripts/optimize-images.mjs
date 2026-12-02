/**
 * Image pipeline for Grace Sport.
 *
 * 1. Converts product/category/hero/about PNG + JPG sources to WebP.
 * 2. Produces 720px gallery thumbnails for the grid (lightbox uses the full image).
 * 3. Writes src/data/gallery-manifest.json so the app never has to import
 *    every gallery photo into the JS bundle (which used to duplicate ~4 MB).
 *
 * Run: npm run images
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const IMAGES_DIR = path.resolve('public/images');
const GALLERY_DIR = path.join(IMAGES_DIR, 'gallery');
const THUMB_DIR = path.join(GALLERY_DIR, 'thumbs');
const MANIFEST_PATH = path.resolve('src/data/gallery-manifest.json');

const CONVERT_DIRS = ['hero', 'about gs', 'categories', 'products', 'gslogo'];

const SIZE_LIMITS = {
  hero: { maxWidth: 1100, quality: 82 },
  'about gs': { maxWidth: 1000, quality: 80 },
  categories: { maxWidth: 800, quality: 80 },
  products: { maxWidth: 1200, quality: 82 },
  gslogo: { maxWidth: 240, quality: 90 },
};

const GALLERY_MAX_WIDTH = 1400;
const GALLERY_QUALITY = 78;
const THUMB_WIDTH = 720;
const THUMB_QUALITY = 70;

const toPosix = (value) => value.replace(/\\/g, '/');

async function convertFile(inputPath, config) {
  const ext = path.extname(inputPath).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) return null;

  const outputPath = inputPath.replace(/\.(png|jpe?g)$/i, '.webp');
  const before = fs.statSync(inputPath).size;
  const metadata = await sharp(inputPath).metadata();
  const wantsResize = metadata.width > config.maxWidth;

  let pipeline = sharp(inputPath, { failOn: 'none' });
  if (wantsResize) {
    pipeline = pipeline.resize(config.maxWidth, null, { withoutEnlargement: true });
  }
  await pipeline.webp({ quality: config.quality, effort: 6 }).toFile(outputPath);

  const after = fs.statSync(outputPath).size;
  fs.rmSync(inputPath);

  return {
    file: toPosix(path.relative(IMAGES_DIR, inputPath)),
    fromKB: Math.round(before / 1024),
    toKB: Math.round(after / 1024),
  };
}

async function optimizeGallery() {
  fs.mkdirSync(THUMB_DIR, { recursive: true });
  const files = fs
    .readdirSync(GALLERY_DIR, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        /\.(webp|png|jpe?g)$/i.test(entry.name) &&
        !entry.name.includes('.optimized'),
    )
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  const entries = [];
  let beforeTotal = 0;
  let afterTotal = 0;

  for (const name of files) {
    const fullPath = path.join(GALLERY_DIR, name);
    const stat = fs.statSync(fullPath);
    beforeTotal += stat.size;

    const metadata = await sharp(fullPath).metadata();
    const needsResize = (metadata.width || 0) > GALLERY_MAX_WIDTH || stat.size > 160 * 1024;
    const needsWebp = !/\.webp$/i.test(name);
    const baseName = name.replace(/\.(webp|png|jpe?g)$/i, '');

    let fullOutput = fullPath;
    if (needsWebp || needsResize) {
      fullOutput = path.join(GALLERY_DIR, baseName + '.webp');
      const tempOutput = path.join(GALLERY_DIR, baseName + '.optimized.webp');
      try {
        let pipeline = sharp(fullPath, { failOn: 'none' });
        if ((metadata.width || 0) > GALLERY_MAX_WIDTH) {
          pipeline = pipeline.resize(GALLERY_MAX_WIDTH, null, { withoutEnlargement: true });
        }
        await pipeline.webp({ quality: GALLERY_QUALITY, effort: 6 }).toFile(tempOutput);
        if (fullOutput !== fullPath) {
          fs.rmSync(fullPath, { force: true });
          fs.renameSync(tempOutput, fullOutput);
        } else {
          fs.copyFileSync(tempOutput, fullOutput);
          fs.rmSync(tempOutput, { force: true });
        }
      } catch (error) {
        console.warn(`  Skipped recompressing ${name}: ${error.message}`);
        try {
          fs.rmSync(tempOutput, { force: true });
        } catch {
          /* locked temp file — safe to leave behind, it is excluded from the manifest */
        }
        fullOutput = fullPath;
      }
    }

    const fullStat = fs.statSync(fullOutput);
    afterTotal += fullStat.size;
    const finalMeta = await sharp(fullOutput).metadata();

    const thumbName = baseName + '.webp';
    const thumbPath = path.join(THUMB_DIR, thumbName);
    await sharp(fullOutput)
      .resize(THUMB_WIDTH, null, { withoutEnlargement: true, fit: 'inside' })
      .webp({ quality: THUMB_QUALITY, effort: 6 })
      .toFile(thumbPath);

    entries.push({
      file: thumbName,
      width: finalMeta.width || null,
      height: finalMeta.height || null,
    });
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(entries, null, 2) + '\n');

  return { count: entries.length, beforeTotal, afterTotal };
}

function walkFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(fullPath));
    else if (entry.isFile()) files.push(fullPath);
  }
  return files;
}

async function main() {
  console.log('Grace Sport image pipeline\n');

  const converted = [];
  for (const dir of CONVERT_DIRS) {
    const absoluteDir = path.join(IMAGES_DIR, dir);
    if (!fs.existsSync(absoluteDir)) continue;
    for (const file of walkFiles(absoluteDir)) {
      const result = await convertFile(file, SIZE_LIMITS[dir]);
      if (result) converted.push(result);
    }
  }

  for (const item of converted) {
    console.log(`  ${item.file}: ${item.fromKB} KB -> ${item.toKB} KB`);
  }

  if (fs.existsSync(GALLERY_DIR)) {
    const gallery = await optimizeGallery();
    console.log(
      `\n  Gallery: ${gallery.count} photos, ${(gallery.beforeTotal / 1048576).toFixed(1)} MB -> ` +
        `${(gallery.afterTotal / 1048576).toFixed(1)} MB full size + thumbnails`
    );
    console.log(`  Manifest: ${toPosix(path.relative(process.cwd(), MANIFEST_PATH))}`);
  }

  const convertedBefore = converted.reduce((sum, item) => sum + item.fromKB, 0);
  const convertedAfter = converted.reduce((sum, item) => sum + item.toKB, 0);
  console.log(`\n  Converted assets: ${convertedBefore} KB -> ${convertedAfter} KB`);
  console.log('\nDone. Run "npm run build" to verify.\n');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});