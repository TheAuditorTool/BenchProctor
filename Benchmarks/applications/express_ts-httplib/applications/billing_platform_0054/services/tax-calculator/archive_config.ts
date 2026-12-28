// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const archiveConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const _raw = remark;
  const dunning = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(dunning))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + dunning, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
