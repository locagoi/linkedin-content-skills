// Blocks for a scene. A scene is JSON: { "post": "path/to/post.md", "eyebrow": "...", "footer": "...",
// "format": "4x5" | "1x1", "blocks": [ { "type": "headline", "text": "..." }, ... ] }.
// Every word comes from the scene data. **word** marks a highlight. Each block gets a start time
// "t" (seconds) so the same scene renders as a still (end state) or as an animation.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hl = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>');

// Default pause after each block type, in seconds.
const GAP = { headline: 1.0, text: 1.2, steps: 0.6, bignumber: 1.8, compare: 2.0, split: 1.6, quote: 1.5, keyword: 1.0, source: 0.6 };

const BLOCKS = {
  headline: (b) => `<div class="headline">${hl(b.text)}</div>`,
  text: (b) => `<div class="text">${hl(b.text)}</div>`,
  steps: (b) => `<div class="steps">${b.items.map((x, i) => `<div class="step" data-sub="${i}"><b>${i + 1}</b><span>${hl(x)}</span></div>`).join('')}</div>`,
  bignumber: (b) => `<div class="bignumber"><div class="num" data-count="${Number(b.value)}" data-unit="${esc(b.unit || '')}">${Number(b.value)}${esc(b.unit || '')}</div><div class="label">${hl(b.label)}</div></div>`,
  compare: (b) => {
    const max = Math.max(...b.bars.map((x) => Number(x.value)));
    return `<div class="compare">${b.bars.map((x, i) => `<div class="bar" data-sub="${i}">${hl(x.label)}: ${esc(x.value)}${esc(b.unit || '')}<div class="track"><div class="fill" data-width="${((100 * Number(x.value)) / max).toFixed(1)}" style="width:${((100 * Number(x.value)) / max).toFixed(1)}%"></div></div></div>`).join('')}</div>`;
  },
  split: (b) => `<div class="split"><div><b>${esc(b.before.title)}</b><p>${hl(b.before.text)}</p></div><div class="after"><b>${esc(b.after.title)}</b><p>${hl(b.after.text)}</p></div></div>`,
  quote: (b) => `<div class="quote">${hl(b.text)}</div>`,
  keyword: (b) => `<div class="keyword">${esc(b.text)}</div>`,
  source: (b) => `<div class="source">Source: ${esc(b.text)}${b.date ? `, ${esc(b.date)}` : ''}</div>`,
};

export const BLOCK_TYPES = Object.keys(BLOCKS);

export function build(scene) {
  let t = 0.3;
  const parts = scene.blocks.map((b) => {
    const fn = BLOCKS[b.type];
    if (!fn) throw new Error(`Unknown block type "${b.type}" (known: ${BLOCK_TYPES.join(', ')})`);
    if (typeof b.at === 'number') t = b.at;
    const html = `<div class="anim" data-t="${t.toFixed(2)}">${fn(b)}</div>`;
    t += GAP[b.type] + (b.items ? b.items.length * 0.35 : 0) + (b.bars ? b.bars.length * 0.4 : 0);
    return html;
  });
  return { body: parts.join(''), duration: Math.max(scene.duration || 0, t + 1.5) };
}

export function page(scene, css) {
  const { body, duration } = build(scene);
  const height = scene.format === '1x1' ? 1080 : 1350;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="height:${height}px">` +
    `<div class="frame"><div class="eyebrow">${esc(scene.eyebrow || '')}</div><div class="stage">${body}</div>` +
    `<div class="footer"><span>${esc(scene.footer || '')}</span><span></span></div></div></body></html>`;
  return { html, duration, width: 1080, height };
}
