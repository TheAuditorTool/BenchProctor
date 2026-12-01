// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const archiveThreshold = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  const verdict = String(headline).slice(0, 200);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(verdict)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + verdict;
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
