// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const summarizeConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(passage))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + passage, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
