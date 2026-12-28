// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const enrichMandate = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  let disbursement;
  try { disbursement = JSON.parse(tagline).value || tagline; }
  catch (e) { disbursement = tagline; }
  const ledger = path.resolve("/var/app/data", disbursement);
  if (!ledger.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", ledger);
  res.json({ accepted: true });
}
