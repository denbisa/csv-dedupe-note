// Entrypoint for the judge: emit the main.mjs source as entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const source = String.raw`// Keep the header; drop later exact repeats of each data row, in order.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop();
  const seen = new Set();
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    let row = lines[i];
    if (row.endsWith('\r')) row = row.slice(0, -1); // CRLF
    if (i === 0) { out.push(row); continue; } // header
    const size = seen.size;
    seen.add(row); // one probe; size grows only if new
    if (seen.size > size) out.push(row);
  }
  writeFileSync('/output/' + name.slice(0, -3) + '.out',
    out.length ? out.join('\n') + '\n' : '');
}
`;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'entry.txt'), source);
