/**
 * Generates WebP thumbnails + short low-res preview MP4s for faster hover playback.
 * Run: npm run optimize:assets
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
const previewsDir = path.join(publicDir, "previews");
const thumbsDir = path.join(publicDir, "thumbs");

const PNGS = [
  "white duck.png",
  "auto.png",
  "airbuds.png",
  "Aiprodcast.png",
  "Braclete.png",
  "islam.png",
  "myintro.png",
  "thumbnail.png",
  "ali-imran-portrait.png",
];

const MP4S = [
  "white duck family.mp4",
  "autoscale.mp4",
  "airbuds.mp4",
  "pordcast.mp4",
  "braclete.mp4",
  "islam.mp4",
  "my intro.mp4",
  "showreel.mp4",
];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function slugify(filename) {
  return filename
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function optimizePngs() {
  ensureDir(thumbsDir);
  const map = {};

  for (const file of PNGS) {
    const input = path.join(publicDir, file);
    if (!fs.existsSync(input)) {
      console.warn(`skip missing png: ${file}`);
      continue;
    }

    const base = slugify(file);
    const output = path.join(thumbsDir, `${base}.webp`);

    await sharp(input)
      .resize({ width: 960, withoutEnlargement: true })
      .webp({ quality: 72, effort: 4 })
      .toFile(output);

    const before = fs.statSync(input).size;
    const after = fs.statSync(output).size;
    map[file] = `/thumbs/${base}.webp`;
    console.log(`webp ${file}: ${(before / 1024 / 1024).toFixed(2)}MB → ${(after / 1024).toFixed(0)}KB`);
  }

  return map;
}

async function optimizeMp4s() {
  let ffmpegPath;
  try {
    const mod = await import("@ffmpeg-installer/ffmpeg");
    ffmpegPath = mod.default.path;
  } catch {
    console.warn("FFmpeg installer not found — run npm install. Skipping video previews.");
    return {};
  }

  ensureDir(previewsDir);
  const map = {};

  for (const file of MP4S) {
    const input = path.join(publicDir, file);
    if (!fs.existsSync(input)) {
      console.warn(`skip missing mp4: ${file}`);
      continue;
    }

    const base = slugify(file);
    const output = path.join(previewsDir, `${base}.mp4`);

    try {
      execFileSync(
        ffmpegPath,
        [
          "-y",
          "-i",
          input,
          "-t",
          "10",
          "-vf",
          "scale=640:-2",
          "-c:v",
          "libx264",
          "-crf",
          "32",
          "-preset",
          "fast",
          "-movflags",
          "+faststart",
          "-an",
          output,
        ],
        { stdio: "inherit" },
      );

      const before = fs.statSync(input).size;
      const after = fs.statSync(output).size;
      map[file] = `/previews/${base}.mp4`;
      console.log(
        `preview ${file}: ${(before / 1024 / 1024).toFixed(2)}MB → ${(after / 1024 / 1024).toFixed(2)}MB`,
      );
    } catch (err) {
      console.warn(`ffmpeg failed for ${file}`, err.message);
    }
  }

  return map;
}

const thumbMap = await optimizePngs();
const previewMap = await optimizeMp4s();

const manifest = {
  thumbs: thumbMap,
  previews: previewMap,
  generatedAt: new Date().toISOString(),
};

fs.writeFileSync(path.join(publicDir, "media-manifest.json"), JSON.stringify(manifest, null, 2));
console.log("\nWrote public/media-manifest.json");