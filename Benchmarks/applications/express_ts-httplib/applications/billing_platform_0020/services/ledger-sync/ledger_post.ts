// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const postLedgerEntry = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  await fetch("http://billing-api:8080/submit_invoice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
