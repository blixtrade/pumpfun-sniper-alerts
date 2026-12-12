import { test, assert, calls, reset, fx } from './harness.js';
import { goodDev, checkOnce, line } from '../index.js';

test('filters on record', () => { assert.ok(goodDev({ graduations: 3, graduation_rate_pct: 50 })); assert.ok(!goodDev({ graduations: 0, graduation_rate_pct: 0 })); assert.ok(!goodDev({ graduations: 1, graduation_rate_pct: 5 }, { minRate: 20 })); });
test('alerts on good devs only once', async () => { reset(); const seen = new Set(); const h = await checkOnce(seen); assert.equal(h.length, fx.launches.launches.length); assert.ok(line(h[0]).startsWith('ALERT')); assert.equal((await checkOnce(seen)).length, 0); });
test('dev buy filter skips the creator lookup', async () => { reset(); await checkOnce(new Set(), { minDevBuy: 1e9 }); assert.equal(calls.length, 1); });
