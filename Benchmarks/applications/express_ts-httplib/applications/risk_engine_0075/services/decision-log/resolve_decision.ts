// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const resolveDecision = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.authorization as string) || "";
  const fields = new Map([["value", String(remark)]]);
  const grievance = fields.get("value") ?? "";
  let verdict = "";
  try { verdict = fs.realpathSync(path.resolve("/var/app/data", grievance)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!verdict.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(verdict, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
