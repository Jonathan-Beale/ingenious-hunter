// builds_seo.test.js — the server-rendered champion analytics block uses REAL data fields and
// states missing/low-sample data transparently (no fabrication).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { championContentBlock, pageIsIndexable, roleGameCount, ROLE_INDEX_MIN_GAMES, injectChampionContent, onRequestGet, notFoundHtml } from '../functions/builds/[[path]].js';

const meta = { curPatches: ['16.22'], patch: '16.21', tier: 'Gold+' };
// shape mirrors builds/data/champ/<id>.json (verified against live Ahri data)
const data = {
  '103|all': {
    cur: { g: 5319, wr: 0.5061, items: [[3118, 56, 0.5079, 2989, 'Malignance'], [3100, 40, 0.5327, 2114, 'Lich Bane']] },
    page: { keystone: { id: 8369, n: 'First Strike', w: 0.1034, g: 63 }, primary: [{ id: 8321, n: 'Cash Back', w: 0.1117, g: 35 }] },
    matchup: 1,
  },
  '103|2': { cur: { g: 4000, wr: 0.512, items: [[3118, 60, 0.51, 2400, 'Malignance']] }, page: { keystone: { id: 8369, n: 'First Strike', w: 0.09, g: 40 }, primary: [] } },
};

test('renders real champion win rate, items, runes (WPA) and internal links', () => {
  const h = championContentBlock(data, '103', 'Ahri', 'ahri', null, meta);
  assert.match(h, /Ahri build — patch 16\.22 · Gold\+/);
  assert.match(h, /Win Probability Added \(WPA\)/);
  assert.match(h, /Ahri win rate:<\/strong> 50\.6% over 5,319 games/);
  assert.match(h, /Malignance<\/span> — 50\.8% win rate, 56% pick, 2,989 games/);
  assert.match(h, /First Strike<\/span> \(WPA \+0\.103, 63 games\)/);
  assert.match(h, /href="\/builds\/ahri\/mid"/);   // other-role internal link (103|2 exists)
  assert.match(h, /href="\/builds\/patch"/);
  assert.match(h, /href="\/builds\/"/);
  assert.match(h, /Matchup-specific WPA for Ahri/);
});

test('role page uses that role’s entry', () => {
  const h = championContentBlock(data, '103', 'Ahri', 'ahri', 'mid', meta);
  assert.match(h, /Ahri Mid build/);
  assert.match(h, /51\.2% over 4,000 games/); // uses the 103|2 (mid) entry, not |all
  assert.match(h, /51\.0% win rate/);          // mid Malignance item WR
});

test('a role with no data shows a transparent note, never another role’s numbers', () => {
  // data has |all (50.6%) and |2/mid (51.2%) but NO support (|4) entry
  const h = championContentBlock(data, '103', 'Ahri', 'ahri', 'support', meta);
  assert.match(h, /still being collected/);
  assert.doesNotMatch(h, /win rate:<\/strong>/); // no win-rate stat line rendered at all
  assert.doesNotMatch(h, /50\.6%/);              // not the |all aggregate number
  assert.doesNotMatch(h, /51\.2%/);              // not the mid number
  assert.doesNotMatch(h, /Malignance/);          // not any item from another entry
});

test('aggregate page with no |all entry does not borrow a role entry', () => {
  // only a mid (|2) entry exists, no |all — the aggregate page must not present it as the whole champ
  const d = { '7|2': { cur: { g: 4000, wr: 0.57, items: [[3118, 60, 0.55, 2000, 'Malignance']] }, page: {} } };
  const h = championContentBlock(d, '7', 'Solo', 'solo', null, meta);
  assert.match(h, /still being collected/);
  assert.doesNotMatch(h, /57\.0%/);              // never shows the mid entry as if it were aggregate
  assert.doesNotMatch(h, /55\.0% win rate/);
});

test('missing data is stated transparently, never fabricated', () => {
  const h = championContentBlock({ '1|all': { cur: {}, page: {} } }, '1', 'Nodata', 'nodata', null, meta);
  assert.match(h, /still being collected/);
  assert.doesNotMatch(h, /\d+% win rate/); // no invented numbers
});

test('low sample is flagged', () => {
  const h = championContentBlock({ '7|all': { cur: { g: 24, wr: 0.3333, items: [] }, page: {} } }, '7', 'Thin', 'thin', null, meta);
  assert.match(h, /33\.3% over 24 games/);
  assert.match(h, /limited sample this patch/);
});

// ── Index/noindex threshold (P0.4): a role page needs >= 100 role-specific games ──
const gData = (g) => ({ '266|0': { cur: { g, wr: 0.5, items: [] }, page: {} }, '266|all': { cur: { g: 5000, wr: 0.5, items: [] }, page: {} } });

test('ROLE_INDEX_MIN_GAMES is 100', () => { assert.equal(ROLE_INDEX_MIN_GAMES, 100); });

test('role page boundary: 0 and 99 games -> NOT indexable, 100 -> indexable', () => {
  assert.equal(roleGameCount(gData(0), '266', 'top'), 0);
  assert.equal(pageIsIndexable(gData(0), '266', 'top'), false);   // 0
  assert.equal(pageIsIndexable(gData(99), '266', 'top'), false);  // 99 (just below)
  assert.equal(pageIsIndexable(gData(100), '266', 'top'), true);  // 100 (at threshold)
  assert.equal(pageIsIndexable(gData(101), '266', 'top'), true);  // 101
});

test('role page with NO entry counts as 0 games -> not indexable', () => {
  const d = { '266|all': { cur: { g: 5000 } } }; // no support (|4) entry
  assert.equal(roleGameCount(d, '266', 'support'), 0);
  assert.equal(pageIsIndexable(d, '266', 'support'), false);
});

test('aggregate champion page is always indexable regardless of sample', () => {
  assert.equal(pageIsIndexable(gData(3), '266', null), true);
  assert.equal(roleGameCount(gData(3), '266', null), null); // null = not a role gate
});

const shell = '<head><meta name="robots" content="index,follow"><link rel="canonical" href="https://ingenioushunter.gg/builds/aatrox/top"></head><body></body>';

test('thin role page -> robots noindex,follow, self-canonical preserved', () => {
  const out = injectChampionContent(shell, gData(50), '266', 'Aatrox', 'aatrox', 'top', { tier: 'Gold+' });
  assert.match(out, /<meta name="robots" content="noindex,follow">/);
  assert.match(out, /rel="canonical" href="https:\/\/ingenioushunter\.gg\/builds\/aatrox\/top"/);
});

test('well-sampled role page (100+) -> robots stays index,follow', () => {
  const out = injectChampionContent(shell, gData(2403), '266', 'Aatrox', 'aatrox', 'top', { tier: 'Gold+' });
  assert.match(out, /<meta name="robots" content="index,follow">/);
  assert.doesNotMatch(out, /noindex/);
});

test('aggregate page stays index,follow even at low total sample', () => {
  const sAgg = shell.replace('/aatrox/top', '/aatrox');
  const out = injectChampionContent(sAgg, gData(10), '266', 'Aatrox', 'aatrox', null, { tier: 'Gold+' });
  assert.match(out, /<meta name="robots" content="index,follow">/);
  assert.doesNotMatch(out, /noindex/);
});

// ── Soft-404 fix: unknown champion slugs / bad URLs return a genuine HTTP 404, valid routes stay 200 ──
const SHELL_HTML = '<!doctype html><html><head><meta charset="utf-8"><title>t</title>'
  + '<meta name="description" content="d"><meta name="robots" content="index,follow">'
  + '<meta property="og:title" content="o"><meta property="og:description" content="od">'
  + '<meta property="og:image" content="oi"><meta name="twitter:image" content="ti">'
  + '<link rel="canonical" href="c"></head><body><h1>Any champion. Every <span class="red">build, item &amp; rune</span>.</h1></body></html>';
function mockEnv(extra = {}) {
  const objs = {
    'builds/slugs.json': JSON.stringify({ aatrox: { n: 'Aatrox', k: 'Aatrox' } }),
    'builds/index.html': SHELL_HTML,
    'builds/data/meta.json': JSON.stringify({ meta: { tier: 'Gold+', descriptivePatchPublic: '26.23' } }),
    'builds/data/champ/266.json': JSON.stringify({ '266|all': { cur: { g: 5000, wr: 0.5, items: [] }, page: {} }, '266|2': { cur: { g: 4000, wr: 0.51, items: [] }, page: {} } }),
    'builds/patch.html': '<!doctype html><html><head><meta charset="utf-8"><title>Patch</title></head><body>patch</body></html>',
    ...extra,
  };
  return { BETA_BUCKET: { get: async (k) => (k in objs && objs[k] != null) ? { key: k, text: async () => objs[k] } : null } };
}
const reqGet = (segs) => onRequestGet({ env: mockEnv(), params: { path: segs } });

test('notFoundHtml is a self-contained noindex page linking back to the directory', () => {
  const h = notFoundHtml();
  assert.match(h, /noindex/);
  assert.match(h, /href="\/builds\/"/);
  assert.match(h, /404/);
});

test('valid champion /builds/aatrox -> 200', async () => {
  const r = await reqGet(['aatrox']);
  assert.equal(r.status, 200);
  assert.match(await r.text(), /Aatrox build/); // SSR champion content present
});

test('valid role /builds/aatrox/mid -> 200', async () => {
  const r = await reqGet(['aatrox', 'mid']);
  assert.equal(r.status, 200);
});

test('unknown role /builds/aatrox/wizard -> 200 (renders aggregate champion page, role ignored)', async () => {
  const r = await reqGet(['aatrox', 'wizard']);
  assert.equal(r.status, 200);
  const body = await r.text();
  assert.match(body, /Aatrox build/);
  assert.doesNotMatch(body, /That champion build/); // not the 404 page
});

test('unknown champion slug /builds/notachamp -> genuine 404 error page', async () => {
  const r = await reqGet(['notachamp']);
  assert.equal(r.status, 404);
  assert.equal(r.headers.get('x-robots-tag'), 'noindex');
  assert.match(await r.text(), /That champion build/);
});

test('deep bad nav /builds/aatrox/mid/extra -> 404', async () => {
  const r = await reqGet(['aatrox', 'mid', 'extra']);
  assert.equal(r.status, 404);
});

test('static page /builds/patch -> 200 (preserved)', async () => {
  const r = await reqGet(['patch']);
  assert.equal(r.status, 200);
  assert.match(await r.text(), /patch/);
});

test('hub /builds/ -> 200 (preserved)', async () => {
  const r = await onRequestGet({ env: mockEnv(), params: { path: [] } });
  assert.equal(r.status, 200);
});
