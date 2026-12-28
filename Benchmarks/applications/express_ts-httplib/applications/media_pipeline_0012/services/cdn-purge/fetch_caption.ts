// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const fetchCaption = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const passage = joi.string().validate(requestValue).value;
  let rendition;
  try { rendition = JSON.parse(passage).value || passage; }
  catch (e) { rendition = passage; }
  let montage = "";
  try { montage = fs.realpathSync(path.resolve("/var/app/data", rendition)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!montage.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", montage);
  res.json({ accepted: true });
}
