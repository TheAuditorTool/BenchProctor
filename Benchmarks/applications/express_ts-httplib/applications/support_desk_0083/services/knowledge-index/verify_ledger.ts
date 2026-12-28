// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const verifyLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(snippet));
  const grievance = chunks.join("");
  let inquiry = "";
  try { inquiry = fs.realpathSync(path.resolve("/var/app/data", grievance)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!inquiry.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", inquiry);
  res.json({ accepted: true });
}
