// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const summarizePayouts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = userInput;
  const data = (chunk && chunk.length > 0) ? chunk : 'default';
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
