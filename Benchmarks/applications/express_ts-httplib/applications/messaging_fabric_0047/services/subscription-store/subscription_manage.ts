// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const manageSubscription = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-custom-header"] as string) || "";
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin: string = parts.join(',');
  await fetch("http://bounce-handler:8080/record_bounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
