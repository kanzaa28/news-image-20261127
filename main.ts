// "The World in One Page" — Friday 27 November 2026 (Node 22, standard library only).
//
// The entry is a front page drawn in-session and saved as entry.png beside
// this file: 40 dated stories across 10 regions, led by the Iranian-linked
// drone strike that killed two Italian technicians in Kuwait, with a UTC
// timeline, a world map and a date check in the footer. This program copies
// that image to /output/entry.png, byte for byte, every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), out);

// The gate refuses any image over 1 MiB: fail loudly instead of shipping one.
if (statSync(out).size > 1048576) {
  throw new Error(`entry.png is ${statSync(out).size} bytes, over the 1 MiB gate`);
}
