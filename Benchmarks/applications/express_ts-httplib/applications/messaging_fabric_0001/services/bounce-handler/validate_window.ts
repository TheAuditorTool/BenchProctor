// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const validateWindow = async (req: Request, res: Response): Promise<void> => {
  const footnote = ((req as any).file?.originalname as string) || "";
  const _raw = footnote;
  const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(bulletin)) { res.status(403).json({error:"forbidden"}); return; }
  const paragraph = "/var/app/data/" + bulletin;
  fs.unlinkSync(paragraph);
  res.json({ accepted: true });
}
