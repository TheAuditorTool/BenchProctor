// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const [disbursement] = String(transcript).split(',');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(disbursement)) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = "/var/app/data/" + disbursement;
  fs.copyFileSync(remittance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
