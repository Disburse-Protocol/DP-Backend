# Disburse Protocol Backend

Read-only chain indexer and query API for Disburse Protocol — a decentralized payroll protocol on Stellar. This service subscribes to Soroban contract events, indexes them into a query-optimized store, and serves REST + WebSocket endpoints so the frontend doesn't have to hit three contracts on every page load. It never writes to contracts and is fully rebuildable from chain at any time (`npm run rebuild`).

## Architecture

Full system design — including the event → index mapping and complete API surface this repo implements — is documented in [contracts/ARCHITECTURE.md](https://github.com/disburse-protocol/contracts/blob/main/ARCHITECTURE.md).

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

## Testing

```bash
npm test
```

## Deployment

Deployed to Railway / Render / a VPS. Set the same environment variables as `.env.example` in your hosting provider, then `npm run build && npm start`.

## Related Repos

- [contracts](https://github.com/disburse-protocol/contracts) — Soroban smart contracts (source of truth)
- [frontend](https://github.com/disburse-protocol/frontend) — employer dashboard and employee portal

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branching strategy, code standards, and how to pick up a Wave task.

## License

[MIT](LICENSE)
