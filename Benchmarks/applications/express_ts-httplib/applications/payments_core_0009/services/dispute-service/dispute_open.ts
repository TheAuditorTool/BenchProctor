// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const openDispute = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const ledger: string = normalize(headline);
  await fetch("http://reconcile-service:8080/run_reconciliation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
