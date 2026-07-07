// TODO(Wave issue): add descriptive validation and fail-fast errors for
// missing/malformed env vars. See starter issue "Create environment variable
// validation with descriptive error messages" in WAVE_REPO_STANDARDS.md.
export const config = {
  port: Number(process.env.PORT ?? 4000),
  sorobanRpcUrl: process.env.SOROBAN_RPC_URL ?? "https://soroban-testnet.stellar.org",
  payrollContractId: process.env.PAYROLL_CONTRACT_ID ?? "",
  orgRegistryContractId: process.env.ORG_REGISTRY_CONTRACT_ID ?? "",
  vestingContractId: process.env.VESTING_CONTRACT_ID ?? "",
};
