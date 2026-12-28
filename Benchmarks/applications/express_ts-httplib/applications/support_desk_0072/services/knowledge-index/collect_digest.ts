// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const collectDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const payload = { raw: subtitle, get value() { return String(this.raw).normalize("NFC"); } };
  const grievance = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + grievance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
