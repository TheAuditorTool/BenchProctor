// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const gauge: string = normalize(snippet);
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + gauge, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
