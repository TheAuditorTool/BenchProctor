// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pruneSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const memo = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + memo);
  res.json({ accepted: true });
}
