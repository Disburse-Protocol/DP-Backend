import { Router } from "express";

export const employeeRouter = Router();

employeeRouter.get("/:address", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/employee/:address" });
});

employeeRouter.get("/:address/payments", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/employee/:address/payments" });
});

employeeRouter.get("/:address/vesting", (_req, res) => {
  res.status(501).json({ error: "not implemented: GET /api/employee/:address/vesting" });
});
