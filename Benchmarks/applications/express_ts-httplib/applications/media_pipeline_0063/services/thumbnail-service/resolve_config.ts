// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const resolveConfig = async (req: Request, res: Response): Promise<void> => {
  const snippet = process.env.MEDIA_INPUT_0063 || "";
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const montage: string = parts.join(',');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: rendition } = _schema.validate(montage);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + rendition, encoding: "utf8" });
  res.json({ accepted: true });
}
