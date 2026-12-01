// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { parts.push(token); }
  const memo: string = parts.join(',');
  JSON.parse(memo);
  res.json({ accepted: true });
}
