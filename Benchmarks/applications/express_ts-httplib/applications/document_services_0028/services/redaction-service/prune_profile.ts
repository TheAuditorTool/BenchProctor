// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const note = joi.string().validate(requestValue).value;
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(note);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const dossier = _schemaVal;
  childProcess.execSync("echo " + dossier);
  res.json({ accepted: true });
}
