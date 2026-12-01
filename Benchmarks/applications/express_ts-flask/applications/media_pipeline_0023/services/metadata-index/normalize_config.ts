// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

export const normalizeConfig = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.query.id as string) || "";
  const montage = nodeUtil.format("%s", quotation);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(montage);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const rendition = _schemaVal;
  childProcess.execSync("echo " + rendition);
  res.json({ accepted: true });
}
