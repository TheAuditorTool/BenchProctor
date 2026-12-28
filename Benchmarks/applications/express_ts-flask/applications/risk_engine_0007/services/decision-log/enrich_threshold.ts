// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const enrichThreshold = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.authorization as string) || "";
  const verdict = String(headline).split(",").map((part) => part.trim()).join(",");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(verdict)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + verdict;
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
