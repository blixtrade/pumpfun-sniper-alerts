import { call, addr, API, KEY_URL, MemecoinApiError } from './lib/client.js';
import { usd, pct, num, short, ago, yes, table } from './lib/format.js';
export { API, KEY_URL, MemecoinApiError };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const USAGE = 'Usage: pumpfun-sniper-alerts [--min-grads 1] [--min-rate 20] [--min-dev-buy 0] [--interval 10] [--once] [--json] [--no-bell]';

/** Does this dev's record pass the filters? */
export const goodDev = (c, { minGrads = 1, minRate = 20 } = {}) => (c.graduations || 0) >= minGrads && (c.graduation_rate_pct || 0) >= minRate;

/** One pass: new launches whose dev passes. */
export async function checkOnce(seen = new Set(), opts = {}) {
  const { launches = [] } = await call('/v1/memecoin/launches', { query: { limit: 20 } });
  const hits = [];
  for (const t of launches.filter((t) => !seen.has(t.mint))) {
    seen.add(t.mint);
    if ((t.creator_bought_sol || 0) < (opts.minDevBuy || 0)) continue;
    try {
      const c = await call('/v1/memecoin/token/' + addr(t.mint, 'mint') + '/creator');
      if (goodDev(c, opts)) hits.push({ coin: t, dev: c });
    } catch (error) {
      console.error('Skipping creator lookup for ' + t.mint + ': ' + (error?.message ?? String(error)));
    }
  }
  return hits;
}

export const line = (h) => 'ALERT  ' + (h.coin.symbol || '?') + '  ' + h.coin.mint + '  dev: ' + h.dev.graduations + '/' + h.dev.launches + ' graduated (' + h.dev.graduation_rate_pct + '%)' + (h.coin.creator_bought_sol != null ? ', dev buy ' + num(h.coin.creator_bought_sol) + ' SOL' : '');

function numericFlag(args, name, fallback, min, max = Infinity) {
  const raw = args[name];
  if (raw === undefined) return fallback;
  const value = typeof raw === 'string' && raw.trim() ? Number(raw) : raw;
  if (!Number.isFinite(value) || value < min || value > max) {
    const range = max === Infinity ? 'at least ' + min : 'between ' + min + ' and ' + max;
    throw new Error('--' + name + ' must be a finite number ' + range);
  }
  return value;
}

export async function run(args) {
  const opts = {
    minGrads: numericFlag(args, 'min-grads', 1, 0),
    minRate: numericFlag(args, 'min-rate', 20, 0, 100),
    minDevBuy: numericFlag(args, 'min-dev-buy', 0, 0),
  };
  const interval = numericFlag(args, 'interval', 10, 1);
  const seen = new Set();
  for (;;) {
    for (const h of await checkOnce(seen, opts)) console.log(args.json ? JSON.stringify(h) : (process.stdout.isTTY && !args['no-bell'] ? '\x07' : '') + line(h));
    if (args.once) return null;
    await sleep(interval * 1000);
  }
}
