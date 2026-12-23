// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";

export const exportRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const restock = nodeUtil.format("%s", heading);
  if (!/^(asc|desc|name|created)$/.test(String(restock))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + restock, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
