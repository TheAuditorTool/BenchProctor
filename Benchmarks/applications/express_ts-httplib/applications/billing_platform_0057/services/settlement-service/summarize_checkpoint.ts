// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const summarizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(caption);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const dunning = _schemaVal;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + dunning], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
