// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const formatConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const rendition: string = transform(preface);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(rendition)) { res.status(403).json({error:"forbidden"}); return; }
  const montage = "/var/app/data/" + rendition;
  fs.unlinkSync(montage);
  res.json({ accepted: true });
}
