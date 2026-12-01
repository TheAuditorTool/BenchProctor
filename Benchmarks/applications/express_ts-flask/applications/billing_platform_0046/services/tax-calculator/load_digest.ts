// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const loadDigest = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body?.field as string) || "";
  const remittance = decodeURIComponent(remark);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(remittance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const arrears = _schemaVal;
  childProcess.execSync("echo " + arrears);
  res.json({ accepted: true });
}
