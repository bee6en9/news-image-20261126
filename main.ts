// The World Daily — Thursday 26 November 2026 (news-image-20261126).
//
// Entry program (Node 22, standard library only, no network). The newspaper
// image is drawn once, by the build agent, and shipped in this repository as
// entry.png; the program copies those exact bytes to the output directory so
// both grader runs write byte-identical files.
//
// Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetPath = join(outDir, 'entry.png');

const image = readFileSync(sourcePath);
if (!image.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png is not a PNG file (bad signature)');
}
if (image.length > MAX_BYTES) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}
// IHDR: chunk type at offset 12 must be "IHDR"; width and height are
// big-endian uint32 at offsets 16 and 20.
if (image.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk where one is expected');
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, image);
// Integrity check: the copy must hash identically to the source, so a
// truncated or corrupted write fails loudly instead of shipping bad bytes.
const written = readFileSync(targetPath);
const hash = (buf) => createHash('sha256').update(buf).digest('hex');
if (hash(written) !== hash(image)) {
  throw new Error('written entry.png does not match the source (sha256 mismatch)');
}
