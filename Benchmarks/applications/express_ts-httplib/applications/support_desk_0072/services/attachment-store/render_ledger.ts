// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const renderLedger = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.SUPPORT_INPUT_0072 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(subtitle);
  const resolved = path.resolve("/var/app/data", grievance);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const inquiry = resolved;
  fs.copyFileSync(inquiry, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
