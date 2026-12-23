// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const remittance = `${remark}`;
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: disbursement } = _schema.validate(remittance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + disbursement], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
