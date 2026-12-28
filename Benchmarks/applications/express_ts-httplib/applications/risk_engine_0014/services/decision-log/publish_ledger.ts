// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const payload = { raw: summary, get value() { return String(this.raw).normalize("NFC"); } };
  const grievance = payload.value;
  let verdict = "";
  try { verdict = fs.realpathSync(path.resolve("/var/app/data", grievance)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!verdict.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(verdict).on("error", () => res.status(404).end()).pipe(res); return;
}
