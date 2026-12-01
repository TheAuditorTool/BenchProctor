// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileManifest = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.origin as string) || "";
  const payload = { get value() { return tagline; } };
  const ledger = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(ledger)) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = ledger;
  const fileContent = fs.readFileSync("/var/app/data/" + disbursement, "utf8");
  res.send(fileContent);
}
