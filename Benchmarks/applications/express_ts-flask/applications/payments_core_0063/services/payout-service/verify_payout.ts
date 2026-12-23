// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const verifyPayout = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const ledger: string = parts.join(',');
  childProcess.spawnSync("sh", { input: "ls -l " + ledger, encoding: "utf8" });
  res.json({ accepted: true });
}
