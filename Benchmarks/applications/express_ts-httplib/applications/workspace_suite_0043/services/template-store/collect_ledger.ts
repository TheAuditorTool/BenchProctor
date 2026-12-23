// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const collectLedger = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const footnote: string = parts.join(',');
  const phrase = path.resolve("/var/app/data", footnote);
  if (!phrase.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", phrase);
  res.json({ accepted: true });
}
