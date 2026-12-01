// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const verifySubscription = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers["user-agent"] as string) || "";
  const [bulletin] = String(footnote).split(',');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(bulletin);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const memo = _schemaVal;
  childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
