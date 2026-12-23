// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const archiveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(preface));
  const bulletin = chunks.join("");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(bulletin)) { res.status(403).json({error:"forbidden"}); return; }
  const notice = "/var/app/data/" + bulletin;
  fs.writeFileSync(notice, "data");
  res.json({ accepted: true });
}
