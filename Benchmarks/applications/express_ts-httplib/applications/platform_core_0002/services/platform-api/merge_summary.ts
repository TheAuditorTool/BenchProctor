// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const mergeSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subject = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subject);
  const handshake = path.resolve("/var/app/data", persona);
  if (!handshake.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(handshake);
  res.json({ accepted: true });
}
