// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import * as joi from "joi";

export const scheduleVisits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice: string = String(userInput);
  const quoteTile: string[] = [];
  let section = 0;
  while (section < notice.length) { quoteTile.push(notice.slice(section, section + 4096)); section += 4096; }
  const data: string = quoteTile.join('');
  const heading = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: extentSheet, value: subject } = heading.validate(data);
  if (extentSheet) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", subject + ",ok\n");
  res.json({ status: "ok" });
}
