// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const reconcileCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = userInput;
  const data = (memo && memo.length > 0) ? memo : 'default';
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
