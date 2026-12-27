// Build a fully self-contained single-file HTML from a vite dist/ folder.
// Usage: node inline.mjs <distDir> <outFile>
import fs from 'node:fs';
import path from 'node:path';

const dist = process.argv[2];
const outFile = process.argv[3];

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

function walk(dir, base = dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, base, acc);
    else acc.push(path.relative(base, p).split(path.sep).join('/'));
  }
  return acc;
}

const b64 = (buf) => Buffer.from(buf).toString('base64');

// assets map: every public file, keyed the way asset() asks for it
const assets = {};
for (const rel of walk(dist)) {
  if (rel.startsWith('assets/') || rel === 'index.html') continue;
  const ext = path.extname(rel).toLowerCase();
  const mime = MIME[ext] || 'application/octet-stream';
  assets[rel] = 'data:' + mime + ';base64,' + b64(fs.readFileSync(path.join(dist, rel)));
}

async function inlineFonts(cssUrl) {
  const res = await fetch(cssUrl, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error('font css ' + res.status);
  const css = await res.text();
  const blocks = css.match(/@font-face \{[^}]*\}/g) || [];
  // keep latin + latin-ext only: the page has no other scripts
  const keep = blocks.filter((b) => /U\+0000-00FF|U\+0100-02BA/.test(b));
  const MIMES = { woff2: 'font/woff2', woff: 'font/woff', truetype: 'font/ttf', opentype: 'font/otf' };
  const out = [];
  for (const block of keep) {
    let next = block;
    const urls = [...block.matchAll(/url\((https:\/\/[^)]+)\)\s*format\('([^']+)'\)/g)];
    for (const m of urls) {
      const r = await fetch(m[1], { headers: { 'User-Agent': UA } });
      if (!r.ok) throw new Error('font file ' + r.status + ' ' + m[1]);
      const mime = MIMES[m[2]] || 'font/woff2';
      const data = 'data:' + mime + ';base64,' + b64(Buffer.from(await r.arrayBuffer()));
      next = next.split(m[1]).join(data);
    }
    out.push(next);
  }
  const joined = out.join('\n');
  if (/https:\/\/fonts\./.test(joined)) throw new Error('font css still points at a remote host');
  return joined;
}

let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const fontHref = (html.match(/<link href="(https:\/\/fonts\.googleapis\.com[^"]+)" rel="stylesheet" \/>/) || [])[1];
let fontCss = '';
if (fontHref) {
  fontCss = await inlineFonts(fontHref);
  html = html.replace(/[ \t]*<link rel="preconnect"[^>]*>\n?/g, '');
  html = html.replace(/[ \t]*<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/g, '');
}

const cssMatch = html.match(/<link rel="stylesheet" crossorigin href="\.\/([^"]+)">/);
if (!cssMatch) throw new Error('no css link');
const cssText = fs.readFileSync(path.join(dist, cssMatch[1]), 'utf8');
html = html.replace(cssMatch[0], () => '<style>' + cssText + '</style>');
if (fontCss) html = html.replace('</head>', () => '  <style>' + fontCss + '</style>\n  </head>');

const jsMatch = html.match(/<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/);
if (!jsMatch) throw new Error('no js script');
const jsText = fs.readFileSync(path.join(dist, jsMatch[1]), 'utf8');
const safeJs = jsText.replace(/<\/script/gi, '<\\/script');
const boot =
  '<script>window.__MK_ASSETS__=' +
  JSON.stringify(assets) +
  '</script>\n    <script type="module">' +
  safeJs +
  '</script>';
html = html.replace(jsMatch[0], () => boot);

const iconMatch = html.match(/<link rel="icon" type="image\/svg\+xml" href="\.\/([^"]+)"\s*\/?>/);
if (iconMatch) {
  const icon = 'data:image/svg+xml;base64,' + b64(fs.readFileSync(path.join(dist, iconMatch[1])));
  html = html.replace(iconMatch[0], () => '<link rel="icon" type="image/svg+xml" href="' + icon + '">');
}

fs.writeFileSync(outFile, html);
console.log(
  JSON.stringify({
    out: outFile,
    bytes: fs.statSync(outFile).size,
    assets: Object.keys(assets).length,
    fonts: fontCss.length,
    leftover: /assets\/index/.test(html),
  })
);
