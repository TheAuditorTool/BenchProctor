// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const annotateReport = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body as string) || "";
  const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
  const remittance = payload.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(remittance)) { res.status(403).json({error:"forbidden"}); return; }
  const ledger = "/var/app/data/" + remittance;
  fs.unlinkSync(ledger);
  res.json({ accepted: true });
}
