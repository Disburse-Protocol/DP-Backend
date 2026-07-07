// Replays all contract events from genesis and reconstructs the entire
// indexed store. Proves the backend is stateless. See ARCHITECTURE.md,
// "Rebuild".
//
// Usage (once implemented): npm run rebuild -- --from-ledger 0
async function rebuild(): Promise<void> {
  throw new Error("not implemented: rebuild — see backend repo issue tracker");
}

rebuild().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});
