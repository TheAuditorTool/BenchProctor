// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const verifyPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(subtitle))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + subtitle);
  res.json({ accepted: true });
}
