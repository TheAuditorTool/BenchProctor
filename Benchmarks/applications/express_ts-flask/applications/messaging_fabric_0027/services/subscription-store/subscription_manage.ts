// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const manageSubscription = async (req: Request, res: Response): Promise<void> => {
  const memo = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const bulletin: string = parts.join(',');
  await fetch("http://digest-service:8000/roll_digest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
