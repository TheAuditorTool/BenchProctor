// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const verifyAlert = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.query.id as string) || "";
  const pending: string[] = String(memo).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const cohort: string = collected.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(cohort))) { res.status(400).json({error:"invalid"}); return; }
  const gauge = cohort;
  fs.unlinkSync("/var/app/data/" + gauge);
  res.json({ accepted: true });
}
