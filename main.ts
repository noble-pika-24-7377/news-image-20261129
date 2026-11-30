// news-image-20261129: the entry image is entry.png beside this file; the program
// copies it to the output directory (MAKEFUN_OUTPUT_DIR locally, /output in the grader).
// Node 22, standard library only.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const bytes = statSync(src).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB gate cap`);
}
// The gate tells PNG from JPEG by the first bytes, whatever the name says;
// refuse a file that is neither before copying it.
const head = readFileSync(src).subarray(0, 8);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isPng && !isJpeg) {
  throw new Error('entry.png is neither a PNG nor a JPEG (first bytes do not match)');
}
copyFileSync(src, join(outDir, 'entry.png'));
console.error(`copied entry.png (${bytes} bytes) to ${join(outDir, 'entry.png')}`);
