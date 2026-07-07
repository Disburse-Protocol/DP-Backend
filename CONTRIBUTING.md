# Contributing to Disburse Protocol Backend

Thanks for your interest in contributing. This repo is the read-only Soroban event indexer and query API for Disburse Protocol. It never writes to contracts and is fully rebuildable from chain. See the [contracts repo's ARCHITECTURE.md](https://github.com/disburse-protocol/contracts/blob/main/ARCHITECTURE.md) for the full system design, including the event → index mapping and REST/WebSocket API this repo implements.

## Branching Strategy

```
main      — production-ready, protected
develop   — active development, PRs merge here
feat/*    — feature branches (from develop)
fix/*     — bug fix branches (from develop)
```

## How to Contribute

1. Fork the repo.
2. Clone your fork.
3. Create a branch from `develop`: `git checkout -b feat/your-feature`.
4. Make changes, write tests.
5. Run linting and tests locally.
6. Push and open a PR against `develop`.
7. Fill out the PR template.
8. Wait for review.

## Code Standards

- ESLint + Prettier (TypeScript). Run `npm run lint` before committing.
- `npm run type-check` must pass with no errors.
- New routes should match the endpoint list in ARCHITECTURE.md's Query API section.

## Commit Convention

```
feat: add payment split configuration
fix: correct timelock calculation overflow
docs: update API route documentation
test: add batch approval unit tests
chore: update dependencies
```

## PR Requirements

- Must pass CI (lint + type-check + test + build).
- Must include tests for new functionality.
- Must not break existing tests.
- Must reference the issue number: `Closes #42`.

## Wave Contributors

- Check the issues labeled `Stellar Wave` for available tasks.
- Apply via the Drips Wave app or comment on the issue.
- Do NOT start coding until you are officially assigned.
- PRs must be submitted before the Wave deadline.

## Local Setup

```bash
npm install
cp .env.example .env   # fill in contract addresses and RPC URL
npm run dev            # starts the API on http://localhost:4000
```
