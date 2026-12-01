// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const normalizeLedger = async (req: Request, res: Response): Promise<void> => {
  const citation = ((req as any).file?.originalname as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(citation);
  const backorder: string = readInput();
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(backorder)) { res.status(403).json({error:"forbidden"}); return; }
  const restock = "/var/app/data/" + backorder;
  fs.writeFileSync(restock, "data");
  res.json({ accepted: true });
}
