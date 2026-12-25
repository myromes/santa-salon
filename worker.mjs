import { counters } from './js/usage.js';

// Static assets are served first. There is deliberately no public reporting endpoint.
const sql = `INSERT INTO daily_usage (day_utc, ${counters.join(', ')})
  VALUES (date('now'), ${counters.map(() => '?').join(', ')})
  ON CONFLICT(day_utc) DO UPDATE SET
  ${counters.map(k => k + ' = ' + k + ' + excluded.' + k).join(', ')}`;
const reply = status => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/usage') return reply(404);
    if (request.method !== 'POST') return reply(405);
    if (request.headers.get('Origin') !== url.origin) return reply(403);
    if (request.headers.get('Sec-GPC') === '1' || request.headers.get('DNT') === '1') return reply(204);
    if (request.headers.get('Content-Type') !== 'application/json') return reply(415);
    const size = Number(request.headers.get('Content-Length'));
    if (!size || size > 512 || request.headers.has('Content-Encoding')) return reply(413);
    const names = await request.json().catch(() => null);
    if (!Array.isArray(names) || !names.length || names.length > counters.length ||
        names.some(k => !counters.includes(k))) return reply(400);
    try {
      await env.USAGE.prepare(sql).bind(...counters.map(k => Number(names.includes(k)))).run();
      return reply(204);
    } catch {
      return reply(503);
    }
  }
};
