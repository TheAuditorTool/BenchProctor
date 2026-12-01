// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const enrichThreshold = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.params.id as string) || "";
  const ledger = tagline != null ? tagline : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(ledger)) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = ledger;
  childProcess.execSync("echo " + disbursement);
  res.json({ accepted: true });
}
