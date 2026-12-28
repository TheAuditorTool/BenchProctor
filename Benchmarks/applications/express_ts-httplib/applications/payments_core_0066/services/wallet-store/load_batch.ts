// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const loadBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const disbursement = `${headline}`;
  const ledger = path.resolve("/var/app/data", disbursement);
  if (!ledger.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", ledger);
  res.json({ accepted: true });
}
