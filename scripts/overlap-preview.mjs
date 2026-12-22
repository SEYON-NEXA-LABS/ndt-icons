import fs from 'node:fs';
import path from 'node:path';

const svgDir = path.join('svgs');
const files = fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg')).sort();

const cards = files
  .map((f) => {
    const svg = fs.readFileSync(path.join(svgDir, f), 'utf8');
    const name = f.replace('.svg', '');
    return `
      <div class="card">
        <div class="row">
          <div class="box normal" title="Normal (100%)">${svg}</div>
          <div class="box xray" title="X-Ray (40% opacity — dark spots = overlapping strokes)">${svg}</div>
        </div>
        <div class="label">${name}</div>
      </div>`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>@ndtexchange/icons Overlap Checker</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; padding: 20px; margin: 0; }
    h1 { font-size: 18px; margin: 0 0 4px; }
    p { font-size: 12px; color: #475569; margin: 0 0 16px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 10px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 10px; }
    .row { display: flex; gap: 8px; justify-content: center; }
    .box { width: 58px; height: 58px; display: flex; align-items: center; justify-content: center; border: 1px dashed #cbd5e1; border-radius: 6px; background: #ffffff; }
    .box svg { width: 44px; height: 44px; color: #0f172a; }
    .xray svg * { opacity: 0.4; }
    .label { font-size: 11px; font-family: ui-monospace, monospace; text-align: center; margin-top: 6px; color: #334155; word-break: break-all; }
  </style>
</head>
<body>
  <h1>@ndtexchange/icons Overlap Checker (${files.length} SVGs)</h1>
  <p>Left: normal stroke (100%). Right: X-ray (40% opacity) — any dark double-inked spot indicates overlapping strokes.</p>
  <div class="grid">${cards}</div>
</body>
</html>`;

fs.writeFileSync('overlap-preview.html', html);
console.log(`Generated overlap-preview.html with ${files.length} icons`);
