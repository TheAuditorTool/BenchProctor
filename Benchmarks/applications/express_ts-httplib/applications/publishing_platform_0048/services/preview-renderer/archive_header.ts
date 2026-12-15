// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const archiveHeader = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.referer as string) || "";
  const addendum = phrase != null ? phrase : '';
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(addendum);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const byline = _schemaVal;
  childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
  res.json({ accepted: true });
}
