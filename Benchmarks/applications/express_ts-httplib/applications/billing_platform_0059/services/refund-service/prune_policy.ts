// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const prunePolicy = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(wording);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(remittance)) { res.status(403).json({error:"forbidden"}); return; }
  const dunning = "/var/app/data/" + remittance;
  fs.writeFileSync(dunning, "data");
  res.json({ accepted: true });
}
