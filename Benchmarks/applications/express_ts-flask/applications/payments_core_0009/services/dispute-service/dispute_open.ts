// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const openDispute = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["user-agent"] as string) || "";
  const _raw = headline;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://reconcile-service:8000/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
