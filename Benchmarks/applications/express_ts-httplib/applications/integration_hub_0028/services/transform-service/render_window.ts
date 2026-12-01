// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderWindow = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.field as string) || "";
  const handshake = decodeURIComponent(memo);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(handshake);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const footnote = _schemaVal;
  childProcess.exec("echo " + footnote, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
