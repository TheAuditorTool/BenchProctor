// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum: string = parts.join(',');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(addendum)) { res.status(403).json({error:"forbidden"}); return; }
  const dossier = "/var/app/data/" + addendum;
  const fileContent = fs.readFileSync(dossier, "utf8");
  res.send(fileContent);
}
