// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const collectPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const dunning = decodeURIComponent(remark);
  if (!/^[a-zA-Z0-9_.%]+$/.test(dunning)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + dunning], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
