// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const issueRefund = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers["user-agent"] as string) || "";
  const parts: string[] = [];
  for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  await fetch("http://ledger-sync:8080/post_ledger_entry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ accepted: true });
}
