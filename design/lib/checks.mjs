// Pure checks, no browser. The renderer calls them; test/checks.test.mjs covers them.

// --- Contrast (WCAG 2 relative luminance)
const hex = (h) => {
  const s = h.replace('#', '');
  const f = s.length === 3 ? s.split('').map((c) => c + c).join('') : s;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) / 255);
};
const lum = (h) => {
  const [r, g, b] = hex(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export function contrast(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
export function readTokens(css) {
  const out = {};
  for (const m of css.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/gi)) out[m[1]] = m[2].trim();
  return out;
}
export const CONTRAST_PAIRS = [['text', 'bg'], ['muted', 'bg'], ['on-accent', 'accent'], ['text', 'surface']];
export function checkContrast(tokens, min = 4.5) {
  const issues = [];
  for (const [fg, bg] of CONTRAST_PAIRS) {
    const a = tokens[fg], b = tokens[bg];
    if (!/^#[0-9a-f]{3,6}$/i.test(a || '') || !/^#[0-9a-f]{3,6}$/i.test(b || '')) { issues.push(`token --${fg} or --${bg} is not a hex color`); continue; }
    const r = contrast(a, b);
    if (r < min) issues.push(`contrast --${fg} on --${bg} is ${r.toFixed(2)}, below ${min}`);
  }
  return issues;
}

// --- Words in the graphic must appear in the post
const words = (s) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
export function postBody(markdown) {
  const m = markdown.match(/<!--\s*POST-START\s*-->([\s\S]*?)<!--\s*POST-END\s*-->/);
  return m ? m[1] : markdown;
}
export function foreignWords(graphicText, postText) {
  const allowed = new Set(words(postText));
  return [...new Set(words(graphicText).filter((w) => !allowed.has(w) && !/^\d+$/.test(w)))];
}

// --- Scene sanity
export function checkScene(scene) {
  const issues = [];
  const json = JSON.stringify(scene.blocks || []);
  if (/\{\{|\}\}|<[A-Z_ ]+>/.test(json)) issues.push('template not filled: placeholders like {{...}} or <...> are left in the scene');
  const hasNumber = (scene.blocks || []).some((b) => b.type === 'bignumber' || b.type === 'compare');
  const hasSource = (scene.blocks || []).some((b) => b.type === 'source' && b.text && b.date);
  if (hasNumber && !hasSource) issues.push('a number block needs a "source" block with text and date');
  if (!scene.post) issues.push('field "post" missing: the words in the graphic cannot be checked against the post');
  return issues;
}

// --- Layout (runs on rectangles measured in the browser)
export function checkLayout(rects, { width, footerTop, margin = 60 }) {
  const issues = [];
  for (const r of rects) {
    if (r.left < margin - 1 || r.right > width - margin + 1) issues.push(`outside the side margin: "${r.text}"`);
    if (r.bottom > footerTop - 10) issues.push(`runs into the footer: "${r.text}"`);
    if (r.scrollWidth > r.clientWidth + 2) issues.push(`text cut off: "${r.text}"`);
  }
  return issues;
}
