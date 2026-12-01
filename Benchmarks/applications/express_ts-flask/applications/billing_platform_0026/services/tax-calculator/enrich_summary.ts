// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichSummary = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.referer as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(subtitle);
  const remittance: string = readInput();
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(remittance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const arrears = _schemaVal;
  childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
