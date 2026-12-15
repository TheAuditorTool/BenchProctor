// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const addendum = [String(phrase), ""].filter((item) => item.length > 0)[0] ?? "";
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(addendum)) { res.status(403).json({error:"forbidden"}); return; }
  const byline = "/var/app/data/" + addendum;
  fs.writeFileSync(byline, "data");
  res.json({ accepted: true });
}
