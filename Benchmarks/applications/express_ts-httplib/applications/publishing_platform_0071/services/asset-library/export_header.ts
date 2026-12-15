// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const exportHeader = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.query.id as string) || "";
  const fields = new Map([["value", String(caption)]]);
  const addendum = fields.get("value") ?? "";
  const resolved = path.resolve("/var/app/data", addendum);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const byline = resolved;
  fs.copyFileSync(byline, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
