// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const summarizeLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const inquiry = tagline != null ? tagline : '';
  const resolved = path.resolve("/var/app/data", inquiry);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = resolved;
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
