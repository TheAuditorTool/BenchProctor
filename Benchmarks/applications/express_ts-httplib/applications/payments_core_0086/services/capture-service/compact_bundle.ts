// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const compactBundle = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  let disbursement;
  try { disbursement = JSON.parse(phrase).value || ""; }
  catch (e) { disbursement = String(phrase); }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(disbursement)) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = "/var/app/data/" + disbursement;
  fs.copyFileSync(remittance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
