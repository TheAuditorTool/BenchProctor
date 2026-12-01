// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const summarizeReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const grievance = String(citation).replace(/\u0000/g, "");
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(grievance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = _schemaVal;
  childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
