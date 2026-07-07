import { Router } from "express";

// Route stubs matching the Query API in ARCHITECTURE.md. Each depends on the
// event watcher / indexed store being implemented — see the "Backend Repo"
// Wave issues in WAVE_REPO_STANDARDS.md.
export const orgsRouter = Router();

orgsRouter.get("/:orgId", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/orgs/:orgId" });
});

orgsRouter.get("/:orgId/employees", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/orgs/:orgId/employees" });
});

orgsRouter.get("/:orgId/payroll/upcoming", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/orgs/:orgId/payroll/upcoming" });
});

orgsRouter.get("/:orgId/payroll/history", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/orgs/:orgId/payroll/history" });
});

orgsRouter.get("/:orgId/batches/:batchId", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/orgs/:orgId/batches/:batchId" });
});

orgsRouter.get("/:orgId/stats", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/orgs/:orgId/stats" });
});
