# Disburse Protocol Backend

Read-only chain indexer and query API for Disburse Protocol — a decentralized payroll protocol on Stellar. This service subscribes to Soroban contract events, indexes them into a query-optimized store, and serves REST + WebSocket endpoints so the frontend doesn't have to hit three contracts on every page load. It never writes to contracts and is fully rebuildable from chain at any time (`npm run rebuild`).

## Architecture

Full system design — including the event → index mapping and complete API surface this repo implements — is documented in [contracts/ARCHITECTURE.md](https://github.com/Disburse-Protocol/DP-Contracts/blob/main/ARCHITECTURE.md).

## Tech Stack

- Node.js 20, TypeScript
- Express
- Vitest for testing
- ESLint + Prettier

## Prerequisites

- Node.js 20+
- npm

## Local Setup

```bash
git clone https://github.com/disburse-protocol/backend.git
cd backend
npm install
cp .env.example .env   # set contract addresses + RPC URL
npm run dev
```

The API starts on `http://localhost:4000`. Check `GET /health` to confirm it's up.

### Testnet Contract Addresses

Source of truth: [contracts README](https://github.com/Disburse-Protocol/DP-Contracts#testnet-addresses).

| Contract | Address |
|---|---|
| Org Registry | `CDQR5XCOVELSUKLEWSV2EKTS2P2DPBV5BVCKWEWAS2DZBFZJRGCBAF72` |
| Payroll | `CD7Q6EOD7XOW2N7ASF3PZJ5QUKKSSGWBKQPUQUD6GLMAQRDXIO2WR54S` |
| Vesting | `CDQWGKBSUVL2TORZMLDVWBDNI4QP366PFCG5LGYGZHCUEMJAADGPK72Y` |
| Test USDC token | `CDLGHX4OJH65EA7CEMBDJCR5L5WCF2O65YMJYCDP2VQPGSXQVCIHMMLQ` |

## Testing

```bash
npm test
```

## Deployment

Deployed to Railway / Render / a VPS. Set the same environment variables as `.env.example` in your hosting provider, then `npm run build && npm start`.

## Related Repos

- [contracts](https://github.com/Disburse-Protocol/DP-Contracts) — Soroban smart contracts (source of truth)
- [frontend](https://github.com/Disburse-Protocol/DP-Frontend) — employer dashboard and employee portal

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branching strategy, code standards, and how to pick up a Wave task.

## License

[MIT](LICENSE)
