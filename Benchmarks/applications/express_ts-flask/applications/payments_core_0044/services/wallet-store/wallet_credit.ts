// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const creditWallet = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.payload as string) || "";
  const chunks: string[] = [];
  chunks.push(String(heading));
  const ledger = chunks.join("");
  await fetch("http://reconcile-service:8000/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
