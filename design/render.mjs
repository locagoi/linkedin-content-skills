#!/usr/bin/env node
// Render a scene to PNG (always) and optionally MP4 and GIF, with checks.
//   node design/render.mjs <scene.json> [out-dir] [--video]
// Exit 0 = rendered and all checks passed, 1 = check findings (files are still written so you can look), 2 = usage error.
// Needs Playwright with Chromium (npm install in design/, then npx playwright install chromium).
// Optional: PLAYWRIGHT_PACKAGE=<absolute path to a package.json that has playwright installed>,
// CHROMIUM_PATH=<browser executable>. --video needs ffmpeg on the PATH.
import { createRequire } from 'node:module';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { page } from './lib/blocks.mjs';
import { checkContrast, checkLayout, checkScene, foreignWords, postBody, readTokens } from './lib/checks.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const video = args.includes('--video');
const [file, out = 'out'] = args.filter((a) => !a.startsWith('--'));
if (!file) { console.error('Usage: node design/render.mjs <scene.json> [out-dir] [--video]'); process.exit(2); }

const scene = JSON.parse(readFileSync(file, 'utf8'));
const slug = basename(file, '.json');
const tokensCss = readFileSync(process.env.TOKENS_CSS || join(here, 'tokens.css'), 'utf8');
const css = tokensCss + readFileSync(join(here, 'graphic.css'), 'utf8');
const { html, duration, width, height } = page(scene, css);

const issues = [...checkScene(scene), ...checkContrast(readTokens(tokensCss))];

const require = createRequire(process.env.PLAYWRIGHT_PACKAGE || join(here, 'package.json'));
const { chromium } = require('playwright');
const tmp = mkdtempSync(join(tmpdir(), 'render-'));
const htmlFile = join(tmp, `${slug}.html`);
writeFileSync(htmlFile, html);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const tab = await browser.newPage({ viewport: { width, height } });
await tab.goto('file://' + htmlFile, { waitUntil: 'load' });
await tab.evaluate(() => document.fonts.ready);

// Animation is a pure function of time: setTime(T) puts every block in its state at T.
const setTime = (T) => tab.evaluate((T) => {
  const k = (x) => Math.max(0, Math.min(1, x));
  document.querySelectorAll('.anim').forEach((e) => {
    const t0 = +e.dataset.t, p = k((T - t0) / 0.45);
    e.style.opacity = p; e.style.transform = `translateY(${(1 - p) * 20}px)`;
    e.querySelectorAll('[data-sub]').forEach((s) => { const q = k((T - t0 - 0.2 - +s.dataset.sub * 0.35) / 0.35); s.style.opacity = q; });
    e.querySelectorAll('[data-width]').forEach((f, i) => { f.style.width = (+f.dataset.width * k((T - t0 - 0.3 - i * 0.4) / 0.9)) + '%'; });
    const n = e.querySelector('[data-count]');
    if (n) { const q = k((T - t0 - 0.2) / 1.4); n.textContent = Math.round(+n.dataset.count * (1 - (1 - q) ** 3)) + n.dataset.unit; }
  });
}, T);

// Checks on the end state.
await setTime(duration);
const measured = await tab.evaluate(() => {
  const footerTop = document.querySelector('.footer').getBoundingClientRect().top;
  const rects = [...document.querySelectorAll('.stage .anim > *, .stage .step, .stage .bar')].map((e) => {
    const r = e.getBoundingClientRect();
    return { left: r.left, right: r.right, bottom: r.bottom, scrollWidth: e.scrollWidth, clientWidth: e.clientWidth, text: e.innerText.slice(0, 40) };
  });
  return { footerTop, rects, text: document.querySelector('.stage').innerText + ' ' + document.querySelector('.eyebrow').innerText, bodyH: document.body.scrollHeight };
});
issues.push(...checkLayout(measured.rects, { width, footerTop: measured.footerTop }));
if (measured.bodyH > height + 1) issues.push(`content is taller than the canvas (${measured.bodyH} > ${height})`);
if (scene.post) {
  const postPath = resolve(dirname(file), scene.post);
  if (!existsSync(postPath)) issues.push(`post file not found: ${scene.post}`);
  else {
    const foreign = foreignWords(measured.text, postBody(readFileSync(postPath, 'utf8')));
    if (foreign.length) issues.push(`words in the graphic that are not in the post: ${foreign.join(', ')}`);
  }
}

const png = join(out, `${slug}.png`);
await tab.screenshot({ path: png });
const written = [png];
if (video) {
  const frames = join(tmp, 'frames'); mkdirSync(frames);
  const fps = 25, n = Math.round(duration * fps);
  for (let f = 0; f < n; f++) { await setTime(f / fps); await tab.screenshot({ path: join(frames, `${String(f).padStart(4, '0')}.png`) }); }
  const mp4 = join(out, `${slug}.mp4`), gif = join(out, `${slug}.gif`);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(frames, '%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', mp4, '-vf', 'fps=12,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=none', gif]);
  written.push(mp4, gif);
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });

// File size limits: set yours (platform limits change). Default for images 5 MB.
const maxMb = Number(process.env.MAX_IMAGE_MB || 5);
for (const f of written.filter((x) => /\.(png|gif)$/.test(x))) {
  const mb = statSync(f).size / 1048576;
  if (mb > maxMb) issues.push(`${basename(f)} is ${mb.toFixed(1)} MB, above MAX_IMAGE_MB=${maxMb}`);
}
writeFileSync(join(out, `${slug}.meta.json`), JSON.stringify({ scene: file, width, height, duration, files: written.map((f) => basename(f)), issues }, null, 2));
console.log(`${slug}: ${width}x${height}, ${duration.toFixed(1)} s, ${written.map((f) => basename(f)).join(', ')}`);
console.log(issues.length ? 'FINDINGS:\n- ' + issues.join('\n- ') : 'All checks passed.');
process.exit(issues.length ? 1 : 0);
