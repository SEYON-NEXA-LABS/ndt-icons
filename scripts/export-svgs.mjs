import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.resolve('src');
const outDir = path.resolve('svgs');
fs.mkdirSync(outDir, { recursive: true });

const fnRegex = /export function (\w+)\([^)]*\)\s*\{\s*return\s*\(\s*<svg[^>]*>([\s\S]*?)<\/svg>\s*\);\s*\}/g;

let count = 0;
for (const file of fs.readdirSync(srcDir)) {
  if (!file.endsWith('.tsx') || file === 'index.tsx') continue;
  const content = fs.readFileSync(path.join(srcDir, file), 'utf8');
  for (const match of content.matchAll(fnRegex)) {
    const name = match[1]
      .replace(/Icon$/, '')
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .toLowerCase();
    const inner = match[2].replace(/\s+strokeDasharray=/g, ' stroke-dasharray=').trim();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  ${inner}\n</svg>\n`;
    fs.writeFileSync(path.join(outDir, `${name}.svg`), svg, 'utf8');
    count++;
  }
}

console.log(`Exported ${count} SVG files to svgs/`);
