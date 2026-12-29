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
    const inner = match[2]
      .replace(/\s+strokeDasharray=/g, ' stroke-dasharray=')
      .replace(/\s+strokeWidth=\{([^}]+)\}/g, ' stroke-width="$1"')
      .trim();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  ${inner}\n</svg>\n`;
    fs.writeFileSync(path.join(outDir, `${name}.svg`), svg, 'utf8');
    count++;
  }
}

console.log(`Exported ${count} SVG files to svgs/`);

// Keep overlap-preview.html mirrored automatically with svgs/
const previewPath = path.resolve('overlap-preview.html');
if (fs.existsSync(previewPath)) {
  const svgFiles = fs.readdirSync(outDir).filter((f) => f.endsWith('.svg')).sort();
  const cards = svgFiles
    .map((f) => {
      const iconName = f.replace(/\.svg$/, '');
      const svgMarkup = fs.readFileSync(path.join(outDir, f), 'utf8').trim();
      return [
        '      <div class="card">',
        '        <div class="row">',
        `          <div class="box normal" title="Normal (100%)">${svgMarkup}</div>`,
        `          <div class="box xray" title="X-Ray (40% opacity — dark spots = overlapping strokes)">${svgMarkup}</div>`,
        '        </div>',
        `        <div class="label">${iconName}</div>`,
        '      </div>',
      ].join('\n');
    })
    .join('\n\n');

  const html = fs.readFileSync(previewPath, 'utf8');
  const startIdx = html.indexOf('<div class="grid">');
  const endIdx = html.indexOf('</body>');
  if (startIdx !== -1 && endIdx !== -1) {
    const header = html.slice(0, startIdx).replace(/\b\d+\s+(icons|SVG)/i, `${svgFiles.length} $1`);
    fs.writeFileSync(
      previewPath,
      `${header}<div class="grid">\n${cards}</div>\n${html.slice(endIdx)}`,
      'utf8'
    );
    console.log(`Mirrored overlap-preview.html with ${svgFiles.length} icons`);
  }
}
