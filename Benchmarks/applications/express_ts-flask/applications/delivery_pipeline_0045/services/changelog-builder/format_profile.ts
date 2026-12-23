// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const formatProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  let tagline;
  try { tagline = JSON.parse(paragraph).value || paragraph; }
  catch (e) { tagline = paragraph; }
  const wording = path.resolve("/var/app/data", tagline);
  if (!wording.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", wording);
  res.json({ accepted: true });
}
