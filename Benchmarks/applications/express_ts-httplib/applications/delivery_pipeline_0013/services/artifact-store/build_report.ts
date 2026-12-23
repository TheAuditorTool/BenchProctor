// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const buildReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const payload = { raw: caption, get value() { return String(this.raw).normalize("NFC"); } };
  const subject = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(subject)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + subject, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
