// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const auditReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const rendition = tagline != null ? tagline : '';
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + rendition);
  res.json({ accepted: true });
}
