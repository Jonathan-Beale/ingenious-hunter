// app/data route tests: a bare gated DIRECTORY returns a genuine 404 (noindex), while the per-file
// endpoints keep working — 200 when authorized, 401 when not, 404 for a missing file, 400 for a bad
// name. Guards the soft-404 cleanup without weakening the password gate.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequest as appIndex } from '../functions/app/index.js';
import { onRequest as dataIndex } from '../functions/data/index.js';
import { onRequestGet as appFile } from '../functions/app/[name].js';
import { onRequestGet as dataFile } from '../functions/data/[name].js';

const PW = 'secret';
function mkEnv(objs = {}) {
  return { BETA_PASSWORD: PW, BETA_BUCKET: { get: async (k) => (k in objs ? { writeHttpMetadata() {}, body: 'BYTES' } : null) } };
}
const ctx = (url, params, env) => ({ request: new Request(url), env, params });

// ── bare directories → 404 noindex ──
test('/app bare directory -> 404 + noindex error page', async () => {
  const r = await appIndex();
  assert.equal(r.status, 404);
  assert.equal(r.headers.get('x-robots-tag'), 'noindex');
  const b = await r.text();
  assert.match(b, /noindex/);
  assert.match(b, /href="\/"/);          // links back home
  assert.doesNotMatch(b, /WPA Analytics/); // NOT the homepage shell
});

test('/data bare directory -> 404 + noindex error page', async () => {
  const r = await dataIndex();
  assert.equal(r.status, 404);
  assert.equal(r.headers.get('x-robots-tag'), 'noindex');
});

// ── valid protected paths preserved (200 when authorized) ──
test('/app/latest.json with correct password -> 200 application/json', async () => {
  const r = await appFile(ctx('https://ingenioushunter.gg/app/latest.json?pw=' + PW, { name: 'latest.json' }, mkEnv({ 'app/latest.json': 1 })));
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /application\/json/);
});

test('/data/meta.json with correct password -> 200 application/json', async () => {
  const r = await dataFile(ctx('https://ingenioushunter.gg/data/meta.json?pw=' + PW, { name: 'meta.json' }, mkEnv({ 'data/meta.json': 1 })));
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /application\/json/);
});

// ── intended 401s preserved ──
test('/app/latest.json without password -> 401', async () => {
  const r = await appFile(ctx('https://ingenioushunter.gg/app/latest.json', { name: 'latest.json' }, mkEnv({ 'app/latest.json': 1 })));
  assert.equal(r.status, 401);
});

test('/data/meta.json with wrong password -> 401', async () => {
  const r = await dataFile(ctx('https://ingenioushunter.gg/data/meta.json?pw=nope', { name: 'meta.json' }, mkEnv({ 'data/meta.json': 1 })));
  assert.equal(r.status, 401);
});

// ── unknown nested paths ──
test('/app/<unknown> with correct password -> 404 not_found (missing object)', async () => {
  const r = await appFile(ctx('https://ingenioushunter.gg/app/nope.json?pw=' + PW, { name: 'nope.json' }, mkEnv({})));
  assert.equal(r.status, 404);
  assert.match(await r.text(), /not_found/);
});

test('/data/<name-with-slash> -> 400 bad_name (path-traversal guard rejects slashes)', async () => {
  const r = await dataFile(ctx('https://ingenioushunter.gg/data/x?pw=' + PW, { name: '../secret' }, mkEnv({ 'data/meta.json': 1 })));
  assert.equal(r.status, 400);
});
