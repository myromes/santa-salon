// Only fixed counters. No tracking storage, user identifiers, coordinates or image data.
export const counters = [
  'opens', 'played', 'selfies', 'downloads', 'share_attempts', 'native_shares',
  'trim', 'grow', 'color', 'styles', 'dryer', 'wear', 'decor', 'scenes',
  'surprise', 'undo', 'reset', 'scissors', 'trimmer', 'razor', 'outfits'
];

export function createUsageTracker(send, target, nav) {
  if (nav.globalPrivacyControl || nav.doNotTrack === '1') return () => {};
  const seen = new Set();
  const pending = new Set();
  let timer;
  function flush() {
    clearTimeout(timer);
    timer = null;
    if (!pending.size) return;
    const body = JSON.stringify([...pending]);
    pending.clear();
    try {
      send('/api/usage', {
        method: 'POST', body, keepalive: true, credentials: 'omit',
        referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json' }
      }).catch(() => {});
    } catch { /* Measurement must never interrupt gameplay. */ }
  }
  target.addEventListener('visibilitychange', () => {
    if (target.visibilityState === 'hidden') flush();
  });
  return (...names) => {
    for (const name of names) {
      if (!counters.includes(name) || seen.has(name)) continue;
      seen.add(name);
      pending.add(name);
    }
    if (pending.size && !timer) timer = setTimeout(flush, 2500);
  };
}
