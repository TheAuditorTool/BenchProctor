// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishIndex = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers.referer as string) || "";
  const addendum = String(wording).replace(/\u0000/g, "");
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: dossier } = _schema.validate(addendum);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + dossier, encoding: "utf8" });
  res.json({ accepted: true });
}
