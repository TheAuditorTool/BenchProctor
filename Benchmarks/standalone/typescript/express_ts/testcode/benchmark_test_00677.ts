// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

export const reassignLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(req.query.probe ?? "ls");
  if (!["ls", "cat", "date", "whoami"].includes(detail)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Probe", detail);
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + data);
  res.json({ accepted: true });
}
