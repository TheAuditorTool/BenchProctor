// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const fetchReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const footnote = joi.string().validate(requestValue).value;
  const payload = { raw: footnote, get value() { return String(this.raw).normalize("NFC"); } };
  const summary = payload.value;
  fs.copyFileSync("/var/app/data/" + summary, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
