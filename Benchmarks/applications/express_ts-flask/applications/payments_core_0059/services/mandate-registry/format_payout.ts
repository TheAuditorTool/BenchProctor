// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const formatPayout = async (req: Request, res: Response): Promise<void> => {
  const summary = ((req as any).file?.originalname as string) || "";
  let remittance;
  try { remittance = JSON.parse(summary).value || summary; }
  catch (e) { remittance = summary; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(remittance)) { res.status(403).json({error:"forbidden"}); return; }
  const ledger = "/var/app/data/" + remittance;
  fs.writeFileSync(ledger, "data");
  res.json({ accepted: true });
}
