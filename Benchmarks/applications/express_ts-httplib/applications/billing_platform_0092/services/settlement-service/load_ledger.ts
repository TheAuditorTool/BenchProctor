// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const arrears: string = transform(preface);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + arrears);
  res.json({ accepted: true });
}
