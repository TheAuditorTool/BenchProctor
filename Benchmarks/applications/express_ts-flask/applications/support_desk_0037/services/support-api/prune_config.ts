// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pruneConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const inquiry = tagline != null ? tagline : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
  res.json({ accepted: true });
}
