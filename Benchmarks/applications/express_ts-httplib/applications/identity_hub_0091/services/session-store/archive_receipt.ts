// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const archiveReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  const payload = { raw: excerpt, get value() { return String(this.raw).normalize("NFC"); } };
  const persona = payload.value;
  const transcript = path.resolve("/var/app/data", persona);
  if (!transcript.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(transcript, "utf8");
  res.send(fileContent);
}
