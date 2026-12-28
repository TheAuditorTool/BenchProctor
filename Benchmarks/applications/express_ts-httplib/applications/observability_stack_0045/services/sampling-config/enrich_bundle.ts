// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const enrichBundle = async (req: Request, res: Response): Promise<void> => {
  const heading = process.env.TELEMETRY_INPUT_0045 || "";
  const cohort = nodeUtil.format("%s", heading);
  if (!/^(asc|desc|name|created)$/.test(String(cohort))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + cohort, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
