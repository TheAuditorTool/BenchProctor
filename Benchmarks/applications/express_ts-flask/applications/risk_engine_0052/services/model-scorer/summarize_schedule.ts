// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const summarizeSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const verdict = decodeURIComponent(memo);
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + verdict);
  res.json({ accepted: true });
}
