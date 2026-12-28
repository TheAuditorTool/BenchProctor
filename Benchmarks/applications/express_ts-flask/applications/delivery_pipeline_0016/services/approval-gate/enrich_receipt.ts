// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const enrichReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const summary: string = normalize(synopsis);
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + summary);
  res.json({ accepted: true });
}
