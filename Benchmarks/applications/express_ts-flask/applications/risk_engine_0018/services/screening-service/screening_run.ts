// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runScreening = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  await fetch("http://risk-api:8000/score_risk", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
