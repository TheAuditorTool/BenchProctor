// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichEscalation = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const note = joi.string().validate(requestValue).value;
  const grievance = `${note}`;
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  childProcess.spawnSync("sh", { input: "ls -l " + inquiry, encoding: "utf8" });
  res.json({ accepted: true });
}
