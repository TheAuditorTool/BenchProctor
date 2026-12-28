// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const validateDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const _raw = snippet;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  fs.copyFileSync("/var/app/data/" + voucher, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
