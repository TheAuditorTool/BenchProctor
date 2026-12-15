// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as joi from "joi";

export const pruneConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const inquiry = nodeUtil.format("%s", tagline);
  const resolved = path.resolve("/var/app/data", inquiry);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = resolved;
  fs.writeFileSync(grievance, "data");
  res.json({ accepted: true });
}
