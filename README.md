<p align="center">
  <img src="assets/hero.png" alt="pump.fun Sniper Alerts" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/pumpfun-sniper-alerts/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/pumpfun-sniper-alerts?style=for-the-badge&logo=github&color=8b5cf6&labelColor=0b101b" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Live%20Alerts-Real--Time-5865f2?style=for-the-badge&labelColor=0b101b">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Hub (45+ Tools)</a></b> ·
  <b><a href="https://memecoinapi.com">🔌 Memecoin API</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ @blixtrade Org</a></b>
</p>

---

# pump.fun Sniper Alerts

pump.fun sniper alerts: get pinged the second a dev with a winning record launches a new coin (past graduations, graduation rate, dev buy). Alerts only, you decide what to buy.

[![CI](https://github.com/blixtrade/pumpfun-sniper-alerts/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/pumpfun-sniper-alerts/actions/workflows/test.yml) [![GitHub stars](https://img.shields.io/github/stars/blixtrade/pumpfun-sniper-alerts?style=flat&color=14f195)](https://github.com/blixtrade/pumpfun-sniper-alerts/stargazers) [![Good first issues](https://img.shields.io/github/issues/blixtrade/pumpfun-sniper-alerts/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/pumpfun-sniper-alerts/labels/good%20first%20issue) ![Node 18+](https://img.shields.io/badge/node-%E2%89%A518-5FA04E) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<p align="center">
  <img src="assets/demo.svg" alt="pumpfun-sniper-alerts demo" width="820">
</p>

<p>
  <a href="https://memecoinapi.com"><b>Powered by memecoinapi.com</b></a>: one API for pump.fun and every memecoin launchpad.
  &nbsp;<a href="https://memecoinapi.com/keys"><b>Get an API key &rarr;</b></a>
</p>

[![npm version](https://img.shields.io/npm/v/pumpfun-sniper-alerts?color=14f195)](https://www.npmjs.com/package/pumpfun-sniper-alerts) [![npm downloads](https://img.shields.io/npm/dm/pumpfun-sniper-alerts)](https://www.npmjs.com/package/pumpfun-sniper-alerts) ![license](https://img.shields.io/badge/license-MIT-green) ![node](https://img.shields.io/badge/node-%3E%3D18-blue) ![deps](https://img.shields.io/badge/dependencies-0-brightgreen)

## Quick start

```bash
export MEMECOINAPI_KEY=c2a_your_key        # PowerShell: $env:MEMECOINAPI_KEY="c2a_your_key"
npx pumpfun-sniper-alerts
npx pumpfun-sniper-alerts --min-grads 2 --min-rate 30 --min-dev-buy 1
```

Make the key at [memecoinapi.com/keys](https://memecoinapi.com/keys). Calls cost a fraction of a cent each from prepaid credit; see [pricing](https://memecoinapi.com/pricing).

## What it looks like

```text
$ pumpfun-sniper-alerts --once
ALERT  DEBTDOG  8zXxDBXJ88eJrKU6SN7ASuviGXnUTpV456tZex9Upump  dev: 1/1 graduated (100%), dev buy 1.41 SOL
ALERT  $HPAY  6Qsn6osXwShUYaqVqXGG7it27G29Ebc4HrcxisZRpump  dev: 1/1 graduated (100%), dev buy 0.01 SOL
ALERT  ch,  FgpgEKXQH8smb12HQ8rJhjendG7hxXfrWGG8BKzYpump  dev: 1/1 graduated (100%), dev buy 0.4 SOL
```

## Use it from Node

```bash
npm install pumpfun-sniper-alerts
```

```js
import { checkOnce } from 'pumpfun-sniper-alerts';

const seen = new Set();
for (const h of await checkOnce(seen, { minGrads: 2 })) console.log(h.coin.mint, h.dev.graduations);
```

Node 18 or newer, no dependencies. The key is read from `MEMECOINAPI_KEY`.

## What it calls

- [`GET /v1/memecoin/launches`](https://memecoinapi.com/endpoints/launches/)
- [`GET /v1/memecoin/token/:mint/creator`](https://memecoinapi.com/endpoints/coin-creator/)

The full API (60+ memecoin endpoints) is in the [memecoin-api SDK](https://github.com/blixtrade/memecoin-api) and the [Python SDK](https://github.com/blixtrade/memecoin-api-python).

## More free tools

- [memecoin-api](https://github.com/blixtrade/memecoin-api)
- [pumpfun-new-tokens](https://github.com/blixtrade/pumpfun-new-tokens)
- [memecoin-safety-score](https://github.com/blixtrade/memecoin-safety-score)
- [pumpfun-bonding-curve](https://github.com/blixtrade/pumpfun-bonding-curve)
- [memecoin-bundle-checker](https://github.com/blixtrade/memecoin-bundle-checker)
- [pumpfun-sniper-checker](https://github.com/blixtrade/pumpfun-sniper-checker)
- [pumpfun-dev-checker](https://github.com/blixtrade/pumpfun-dev-checker)
- [memecoin-trending](https://github.com/blixtrade/memecoin-trending)
- [memecoin-holders](https://github.com/blixtrade/memecoin-holders)
- [memecoin-honeypot-checker](https://github.com/blixtrade/memecoin-honeypot-checker)
- [pumpfun-graduation-tracker](https://github.com/blixtrade/pumpfun-graduation-tracker)
- [pumpfun-stream](https://github.com/blixtrade/pumpfun-stream)
- [memecoin-wallet-pnl](https://github.com/blixtrade/memecoin-wallet-pnl)
- [memecoin-price](https://github.com/blixtrade/memecoin-price)
- [pumpfun-creator-fees](https://github.com/blixtrade/pumpfun-creator-fees)
- [memecoin-launchpad-tracker](https://github.com/blixtrade/memecoin-launchpad-tracker)
- [pumpfun-api](https://github.com/blixtrade/pumpfun-api)
- [memecoin-scanner](https://github.com/blixtrade/memecoin-scanner)
- [smart-money-tracker](https://github.com/blixtrade/smart-money-tracker)
- [memecoin-telegram-bot](https://github.com/blixtrade/memecoin-telegram-bot)
- [pumpfun-discord-alerts](https://github.com/blixtrade/pumpfun-discord-alerts)
- [memecoin-mcp-server](https://github.com/blixtrade/memecoin-mcp-server)
- [memecoin-portfolio-tracker](https://github.com/blixtrade/memecoin-portfolio-tracker)
- [memecoin-copycat-checker](https://github.com/blixtrade/memecoin-copycat-checker)
- [memecoin-api-python](https://github.com/blixtrade/memecoin-api-python)

## Contributing

Issues and pull requests are welcome. If this saved you time, a star helps other people find it.

Not affiliated with pump.fun, Telegram, Discord or any launchpad named here. Nothing here is financial advice.


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

MIT
