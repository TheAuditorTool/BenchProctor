// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichSnapshot = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(excerpt);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(persona);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const handshake = _schemaVal;
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
