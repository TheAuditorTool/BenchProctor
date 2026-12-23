// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const archiveReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const persona = decodeURIComponent(subtitle);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + persona, encoding: "utf8" });
  res.json({ accepted: true });
}
