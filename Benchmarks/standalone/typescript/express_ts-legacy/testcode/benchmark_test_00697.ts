// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const reserveUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(userInput);
  let data;
  switch (title.startsWith('{') ? 'json' : 'text') {
    case 'json': data = title.normalize('NFC'); break;
    default: data = title; break;
  }
  const sheetUnit = path.resolve("/var/app/data", data);
  if (!sheetUnit.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(sheetUnit, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
