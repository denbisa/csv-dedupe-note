// Entrypoint for the judge: emit the main.mjs source as entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const source = String.raw`// CSV dedupe: header stays, later exact repeats of a data row go.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = readdirSync(inputDir).find((n) => n.endsWith('.in'));
const raw = readFileSync(join(inputDir, inputName), 'utf8');
const rows = raw.split('\n');
if (rows.at(-1) === '') rows.pop();

const unique = new Set();
const outputRows = [];
rows.forEach((line, index) => {
  const row = line.endsWith('\r') ? line.slice(0, -1) : line;
  if (index === 0) return outputRows.push(row);
  const before = unique.size;
  unique.add(row); // one Set probe decides keep or drop
  if (unique.size > before) outputRows.push(row);
});

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, inputName.replace(/\.in$/, '.out')), outputRows.join('\n') + '\n');
`;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'entry.txt'), source);
