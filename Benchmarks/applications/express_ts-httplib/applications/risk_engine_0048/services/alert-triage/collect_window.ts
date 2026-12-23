// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const collectWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const verdict = memo != null ? memo : '';
  const grievance = path.resolve("/var/app/data", verdict);
  if (!grievance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
