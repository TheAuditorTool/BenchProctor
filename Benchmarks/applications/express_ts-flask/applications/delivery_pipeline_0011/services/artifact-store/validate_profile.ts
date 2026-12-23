// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const validateProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const phrase = [String(passage), ""].filter((item) => item.length > 0)[0] ?? "";
  const caption = path.resolve("/var/app/data", phrase);
  if (!caption.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(caption);
  res.json({ accepted: true });
}
