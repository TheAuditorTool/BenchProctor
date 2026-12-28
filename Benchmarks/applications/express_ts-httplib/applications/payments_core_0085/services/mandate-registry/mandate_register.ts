// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerMandate = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const parts: string[] = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const ledger: string = parts.join(',');
  await fetch("http://payments-api:8080/authorize_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
  res.json({ accepted: true });
}
