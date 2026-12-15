// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rolloutConfig = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  await fetch("http://feature-flags:8080/evaluate_flag", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ accepted: true });
}
