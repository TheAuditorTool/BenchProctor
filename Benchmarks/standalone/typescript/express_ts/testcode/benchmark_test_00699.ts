// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

const cancelQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(req.query.probe ?? "ls");
  if (!["ls", "cat", "date", "whoami"].includes(fragment)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Probe", fragment);
  const data = nodeUtil.format("%s", userInput);
  childProcess.execSync("echo " + data);
  res.json({ accepted: true });
}

export default cancelQuotes;
