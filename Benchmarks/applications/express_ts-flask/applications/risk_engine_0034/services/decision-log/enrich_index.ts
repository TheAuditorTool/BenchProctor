// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9_.%]+$/.test(paragraph)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + paragraph, encoding: "utf8" });
  res.json({ accepted: true });
}
