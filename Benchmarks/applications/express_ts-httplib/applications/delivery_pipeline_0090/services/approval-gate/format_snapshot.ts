// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const formatSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
  const transcript: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(transcript))) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = transcript;
  childProcess.spawnSync("sh", { input: "ls -l " + paragraph, encoding: "utf8" });
  res.json({ accepted: true });
}
