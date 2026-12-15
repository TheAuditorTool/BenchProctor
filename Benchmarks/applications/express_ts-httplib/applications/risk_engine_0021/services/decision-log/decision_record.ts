// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordDecision = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body?.multipart_field as string) || "";
  const text: string = String(quotation);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const grievance: string = collected.join('');
  await fetch("http://rules-service:8080/evaluate_rule", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
