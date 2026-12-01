// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const rotatePayout = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(summary);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(remittance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const ledger = _schemaVal;
  childProcess.exec("echo " + ledger, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
