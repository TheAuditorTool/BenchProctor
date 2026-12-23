// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const creditWallet = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers["x-forwarded-for"] as string) || "";
  const chunks: string[] = [];
  chunks.push(String(subject));
  const ledger = chunks.join("");
  await fetch("http://dispute-service:8000/open_dispute", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
