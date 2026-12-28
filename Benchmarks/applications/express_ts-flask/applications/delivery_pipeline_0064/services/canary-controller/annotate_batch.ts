// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const annotateBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const memo: string = normalize(citation);
  const subtitle = path.resolve("/var/app/data", memo);
  if (!subtitle.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", subtitle);
  res.json({ accepted: true });
}
