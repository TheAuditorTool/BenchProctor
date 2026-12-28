// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const enrichSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  let backorder;
  try { backorder = JSON.parse(transcript).value || ""; }
  catch (e) { backorder = String(transcript); }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(backorder)) { res.status(403).json({error:"forbidden"}); return; }
  const voucher = "/var/app/data/" + backorder;
  fs.unlinkSync(voucher);
  res.json({ accepted: true });
}
