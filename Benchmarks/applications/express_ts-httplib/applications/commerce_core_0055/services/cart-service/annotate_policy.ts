// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const annotatePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const backorder = [String(transcript), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + backorder, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
