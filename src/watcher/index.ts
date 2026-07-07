// Subscribes to Soroban contract events and indexes them into the query
// store. See ARCHITECTURE.md, "Event Watcher", for the full event -> index
// mapping this needs to implement.
//
// Tracked as Wave issues:
//   - "Implement Soroban event watcher for PayrollExecuted and EmployeePaid events" (Medium)
//   - "Implement full event indexer with rebuild-from-chain capability" (High)
export async function startWatcher(): Promise<void> {
  throw new Error("not implemented: startWatcher — see backend repo issue tracker");
}
