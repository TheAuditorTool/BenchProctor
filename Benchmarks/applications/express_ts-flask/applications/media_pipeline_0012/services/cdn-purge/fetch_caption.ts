// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const fetchCaption = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(passage)) { res.status(403).json({error:"forbidden"}); return; }
  const montage = "/var/app/data/" + passage;
  fs.copyFileSync(montage, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
