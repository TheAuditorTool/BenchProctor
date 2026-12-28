// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const rotateRule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const grievance = String(remark).replace(/\u0000/g, "");
  const verdict = path.resolve("/var/app/data", grievance);
  if (!verdict.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(verdict);
  res.json({ accepted: true });
}
