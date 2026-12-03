// Shared branded 404 for Pages Functions (underscore-prefixed => not itself a route; import-only).
// Used by functions/app/index.js and functions/data/index.js so a bare gated DIRECTORY (/app/,
// /data/) returns a genuine HTTP 404 + noindex error page instead of the 200 SPA homepage shell
// (which was an indexable soft-duplicate). It does NOT touch /app/<file> or /data/<file.json>,
// which keep their own handlers (200 when authorized, 401 when not, 404 for a missing file).
export function notFoundHtml() {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<meta name="robots" content="noindex,follow">'
    + '<title>Page not found · Ingenious Hunter</title>'
    + '<style>html,body{margin:0;height:100%}body{background:#0A0A0A;color:#fff;'
    + 'font:16px/1.6 system-ui,"Segoe UI",Roboto,sans-serif;display:flex;align-items:center;justify-content:center;text-align:center}'
    + '.c{max-width:520px;padding:32px 24px}.e{font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#FF1E1E;font-weight:700}'
    + 'h1{font-size:clamp(26px,6vw,38px);margin:10px 0 6px;letter-spacing:.01em}p{color:#CCC;margin:0 0 22px}'
    + '.a{display:inline-block;margin:0 6px 8px;padding:11px 18px;border-radius:9px;text-decoration:none;font-weight:700;'
    + 'background:#7A0909;border:1px solid rgba(255,30,30,.45);color:#fff}.a:hover{background:#FF1E1E}'
    + '.a.alt{background:#141414;border-color:#2D2D2D}</style></head><body><div class="c">'
    + '<div class="e">404 — Not found</div><h1>There’s nothing here</h1>'
    + '<p>This page doesn’t exist. It may be an old link or a mistyped address.</p>'
    + '<a class="a" href="/">Ingenious Hunter home</a>'
    + '<a class="a alt" href="/builds/">Browse champion builds</a></div></body></html>';
}

export function notFoundResponse() {
  return new Response(notFoundHtml(), {
    status: 404,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-cache',
      'x-content-type-options': 'nosniff',
      'x-robots-tag': 'noindex',
    },
  });
}
