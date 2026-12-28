// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyModel = async (req: Request, res: Response): Promise<void> => {
  const memo = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const verdict: string = parts.join(',');
  await fetch("http://case-service:8080/open_case", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ accepted: true });
}
