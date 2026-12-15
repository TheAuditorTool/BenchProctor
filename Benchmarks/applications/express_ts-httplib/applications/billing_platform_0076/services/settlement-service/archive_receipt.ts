// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const archiveReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(headline) });
  const arrears = options.value;
  if (!/^(asc|desc|name|created)$/.test(String(arrears))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  fs.copyFileSync("/var/app/data/" + remittance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
