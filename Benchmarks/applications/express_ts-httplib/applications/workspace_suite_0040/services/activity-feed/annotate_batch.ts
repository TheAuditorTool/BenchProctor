// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const annotateBatch = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.accept as string) || "";
  const resolved = path.resolve("/var/app/data", snippet);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const citation = resolved;
  fs.copyFileSync(citation, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
