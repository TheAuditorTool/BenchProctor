// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordDecision = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body.payload as string) || "";
  const tokens = String(quotation).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  await fetch("http://rules-service:8000/evaluate_rule", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
