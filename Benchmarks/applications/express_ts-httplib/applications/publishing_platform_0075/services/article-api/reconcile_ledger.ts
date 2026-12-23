// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const reconcileLedger = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.authorization as string) || "";
  const _raw = caption;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  const byline = path.resolve("/var/app/data", addendum);
  if (!byline.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(byline, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
