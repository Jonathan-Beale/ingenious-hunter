// Bare directory /app and /app/ : there is no page here — only the password-gated per-file endpoints
// at /app/<name> (served by [name].js). Return a genuine 404 (noindex) instead of the 200 SPA shell.
// Does NOT affect /app/latest.json or the updater exe, which [name].js handles (200 when authorized,
// 401 when not). Any HTTP method on the bare dir gets the same 404.
import { notFoundResponse } from '../_notfound.js';
export const onRequest = () => notFoundResponse();
