// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const annotateReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const memo = joi.string().validate(requestValue).value;
  let gauge;
  try { gauge = JSON.parse(memo).value || ""; }
  catch (e) { gauge = String(memo); }
  const cohort = path.resolve("/var/app/data", gauge);
  if (!cohort.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(cohort);
  res.json({ accepted: true });
}
