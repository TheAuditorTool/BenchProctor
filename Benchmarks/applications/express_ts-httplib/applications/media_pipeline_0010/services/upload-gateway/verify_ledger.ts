// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const verifyLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(phrase));
  const rendition = chunks.join("");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(rendition)) { res.status(403).json({error:"forbidden"}); return; }
  const montage = "/var/app/data/" + rendition;
  fs.renameSync("/var/app/uploads/incoming.part", montage);
  res.json({ accepted: true });
}
