// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const verifyRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(snippet))) { res.status(400).json({error:"invalid"}); return; }
  const blurb = snippet;
  fs.copyFileSync("/var/app/data/" + blurb, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
