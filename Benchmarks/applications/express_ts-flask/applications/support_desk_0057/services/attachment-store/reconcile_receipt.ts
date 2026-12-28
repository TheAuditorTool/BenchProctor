// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const reconcileReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const grievance = (/^([\s\S]*)$/.exec(String(note)) as RegExpExecArray)[1];
  const inquiry = path.resolve("/var/app/data", grievance);
  if (!inquiry.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(inquiry, "utf8");
  res.send(fileContent);
}
