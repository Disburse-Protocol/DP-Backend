import express, { type Express } from "express";
import { orgsRouter } from "./api/orgs.js";
import { employeeRouter } from "./api/employee.js";

export function createApp(): Express {
  const app = express();
  app.use(express.json());

  app.get("/", (_req, res) => {
    res.json({ name: "Disburse Protocol backend", status: "ok" });
  });

  app.get("/health", (_req, res) => {
    // TODO(Wave issue): report Soroban RPC connectivity status here instead
    // of a static "ok". See starter issue "Add health check endpoint with
    // Stellar RPC connectivity status" in WAVE_REPO_STANDARDS.md.
    res.json({ status: "ok" });
  });

  app.use("/api/orgs", orgsRouter);
  app.use("/api/employee", employeeRouter);

  return app;
}
