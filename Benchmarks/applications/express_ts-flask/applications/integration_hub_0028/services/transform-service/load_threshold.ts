// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const loadThreshold = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body as string) || "";
  const handshake = Buffer.from(memo, "base64").toString();
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(handshake);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const footnote = _schemaVal;
  childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
