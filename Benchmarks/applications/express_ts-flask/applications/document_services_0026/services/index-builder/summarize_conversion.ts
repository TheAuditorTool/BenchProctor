// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const summarizeConversion = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const addendum = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", preface);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + addendum, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
