// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const loadRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const voucher: string = parts.join(',');
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  fs.writeFileSync(backorder, "data");
  res.json({ accepted: true });
}
