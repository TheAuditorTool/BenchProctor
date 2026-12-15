// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const validateBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const footnote = joi.string().validate(requestValue).value;
  const montage = footnote != null ? footnote : '';
  const resolved = path.resolve("/var/app/data", montage);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = resolved;
  fs.writeFileSync(rendition, "data");
  res.json({ accepted: true });
}
