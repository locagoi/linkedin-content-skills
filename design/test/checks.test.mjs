// Runs without a browser: node --test design/test/checks.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrast, checkContrast, readTokens, foreignWords, postBody, checkScene, checkLayout } from '../lib/checks.mjs';
import { build, BLOCK_TYPES } from '../lib/blocks.mjs';

const here = dirname(fileURLToPath(import.meta.url));

test('contrast of black on white is 21', () => assert.equal(Math.round(contrast('#000000', '#ffffff')), 21));
test('default tokens pass the contrast check', () => {
  assert.deepEqual(checkContrast(readTokens(readFileSync(join(here, '..', 'tokens.css'), 'utf8'))), []);
});
test('low contrast is reported', () => {
  const issues = checkContrast({ text: '#999999', bg: '#aaaaaa', muted: '#000000', 'on-accent': '#ffffff', accent: '#000000', surface: '#ffffff' });
  assert.ok(issues.some((i) => i.includes('--text on --bg')));
});
test('words not in the post are reported, numbers are ignored', () => {
  assert.deepEqual(foreignWords('Three steps to 40 replies', 'Here are three steps that got us replies.'), ['to']);
});
test('post markers limit the checked text', () => {
  assert.equal(postBody('notes <!-- POST-START --> body <!-- POST-END --> more').trim(), 'body');
});
test('unfilled template is reported', () => {
  assert.ok(checkScene({ post: 'p.md', blocks: [{ type: 'headline', text: '{{HOOK}}' }] }).length === 1);
});
test('number without dated source is reported', () => {
  const issues = checkScene({ post: 'p.md', blocks: [{ type: 'bignumber', value: 3, label: 'x' }] });
  assert.ok(issues.some((i) => i.includes('source')));
});
test('layout outside the margin is reported', () => {
  const issues = checkLayout([{ left: 10, right: 500, bottom: 100, scrollWidth: 10, clientWidth: 10, text: 'x' }], { width: 1080, footerTop: 1200 });
  assert.equal(issues.length, 1);
});
test('every template builds with known block types', () => {
  const dir = join(here, '..', 'templates');
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.json'))) {
    const scene = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    for (const b of scene.blocks) assert.ok(BLOCK_TYPES.includes(b.type), `${f}: ${b.type}`);
    assert.ok(build(scene).duration > 0);
  }
});
