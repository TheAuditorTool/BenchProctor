// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const collectPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(transcript) });
  const disbursement = options.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(disbursement)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + disbursement, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
