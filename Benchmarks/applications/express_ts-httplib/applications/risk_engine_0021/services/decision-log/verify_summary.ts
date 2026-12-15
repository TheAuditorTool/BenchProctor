// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const verifySummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const quotation = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(quotation);
  fs.copyFileSync("/var/app/data/" + grievance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
