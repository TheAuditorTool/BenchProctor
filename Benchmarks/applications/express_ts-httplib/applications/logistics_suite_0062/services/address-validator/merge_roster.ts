// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const mergeRoster = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.query.id as string) || "";
  const resolved = path.resolve("/var/app/data", tagline);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const consignment = resolved;
  fs.copyFileSync(consignment, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
