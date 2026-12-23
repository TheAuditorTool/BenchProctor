// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const notice = path.resolve("/var/app/data", summary);
  if (!notice.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", notice);
  res.json({ accepted: true });
}
