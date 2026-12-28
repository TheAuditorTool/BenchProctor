// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const pinLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet: string[] = [];
  for (const recordColumn of String(userInput).split(',')) { if (recordColumn !== '') { sheet.push(recordColumn); } }
  const data: string = sheet.join(',');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
