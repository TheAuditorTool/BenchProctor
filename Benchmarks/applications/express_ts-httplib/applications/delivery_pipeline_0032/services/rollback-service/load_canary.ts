// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const loadCanary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const summary = String(note).replace(/\u0000/g, "");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(summary)) { res.status(403).json({error:"forbidden"}); return; }
  const excerpt = "/var/app/data/" + summary;
  fs.renameSync("/var/app/uploads/incoming.part", excerpt);
  res.json({ accepted: true });
}
