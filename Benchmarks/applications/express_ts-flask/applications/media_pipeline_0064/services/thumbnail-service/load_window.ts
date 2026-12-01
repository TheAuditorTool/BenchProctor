// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  const montage = String(caption).replace(/\u0000/g, "");
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(montage);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const rendition = _schemaVal;
  childProcess.exec("echo " + rendition, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
