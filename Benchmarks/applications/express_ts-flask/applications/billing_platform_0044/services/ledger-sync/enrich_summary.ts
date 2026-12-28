// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const enrichSummary = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.accept as string) || "";
  const remittance = nodeUtil.format("%s", paragraph);
  let dunning = "";
  try { dunning = fs.realpathSync(path.resolve("/var/app/data", remittance)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!dunning.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(dunning, "data");
  res.json({ accepted: true });
}
