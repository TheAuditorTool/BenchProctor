// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWatchlist = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  const text: string = String(tagline);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const grievance: string = collected.join('');
  await fetch("http://decision-log:8000/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
