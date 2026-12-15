// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.item?.value as string) || "";
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(caption);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const summary = _schemaVal;
  childProcess.spawnSync("sh", { input: "ls -l " + summary, encoding: "utf8" });
  res.json({ accepted: true });
}
