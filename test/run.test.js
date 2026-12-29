import { test, assert, calls, reset, fx } from './harness.js';
import { parse } from '../lib/args.js';
import { goodDev, checkOnce, line, run } from '../index.js';

test('filters on record', () => { assert.ok(goodDev({ graduations: 3, graduation_rate_pct: 50 })); assert.ok(!goodDev({ graduations: 0, graduation_rate_pct: 0 })); assert.ok(!goodDev({ graduations: 1, graduation_rate_pct: 5 }, { minRate: 20 })); });
test('alerts on good devs only once', async () => { reset(); const seen = new Set(); const h = await checkOnce(seen); assert.equal(h.length, fx.launches.launches.length); assert.ok(line(h[0]).startsWith('ALERT')); assert.equal((await checkOnce(seen)).length, 0); });
test('dev buy filter skips the creator lookup', async () => { reset(); await checkOnce(new Set(), { minDevBuy: 1e9 }); assert.equal(calls.length, 1); });

for (const [flag, invalid] of [
  ['min-grads', ['-1']],
  ['min-rate', ['-1', '100.1']],
  ['min-dev-buy', ['-0.01']],
  ['interval', ['0', '0.9', '-1']],
]) {
  test('--' + flag + ' rejects invalid input before polling', async () => {
    reset();
    for (const value of [...invalid, 'abc', 'Infinity', '', '   ', undefined]) {
      const option = '--' + flag + (value === undefined ? '' : '=' + value);
      await assert.rejects(run(parse([option, '--once'])), new RegExp('--' + flag));
      assert.equal(calls.length, 0);
    }
  });
}

test('run accepts defaults, inclusive bounds and fractional buy thresholds', async (t) => {
  const log = t.mock.method(console, 'log', () => {});
  for (const options of [[], ['--min-grads', '0', '--min-rate', '0', '--min-dev-buy', '0', '--interval', '1'], ['--min-rate=100']]) {
    log.mock.resetCalls();
    await run(parse([...options, '--once']));
    assert.equal(log.mock.callCount(), fx.launches.launches.length);
  }
  log.mock.resetCalls();
  await run(parse(['--min-dev-buy', '0.5', '--once']));
  assert.equal(log.mock.callCount(), fx.launches.launches.filter((c) => c.creator_bought_sol >= 0.5).length);
});

test('bell is emitted only for TTY text output unless --no-bell is passed (#1)', async (t) => {
  const original = Object.getOwnPropertyDescriptor(process.stdout, 'isTTY');
  const log = t.mock.method(console, 'log', () => {});
  try {
    for (const [isTTY, options, expectBell] of [
      [false, [], false], [true, ['--no-bell'], false],
      [true, [], true], [true, ['--json'], false],
    ]) {
      Object.defineProperty(process.stdout, 'isTTY', { configurable: true, value: isTTY });
      reset();
      log.mock.resetCalls();
      await run(parse([...options, '--once']));
      assert.ok(log.mock.callCount() > 0);
      for (const { arguments: [text] } of log.mock.calls) {
        assert.equal(text.startsWith('\x07'), expectBell, `isTTY=${isTTY} options=${options}`);
        if (!expectBell) assert.doesNotMatch(text, /\x07/);
        if (options.includes('--json')) assert.doesNotThrow(() => JSON.parse(text));
      }
    }
  } finally {
    if (original) Object.defineProperty(process.stdout, 'isTTY', original);
    else delete process.stdout.isTTY;
  }
});
