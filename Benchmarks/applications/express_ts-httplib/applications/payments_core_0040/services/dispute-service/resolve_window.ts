// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const resolveWindow = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.origin as string) || "";
  const ledger = nodeUtil.format("%s", note);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(ledger)) { res.status(403).json({error:"forbidden"}); return; }
  const disbursement = "/var/app/data/" + ledger;
  fs.writeFileSync(disbursement, "data");
  res.json({ accepted: true });
}
