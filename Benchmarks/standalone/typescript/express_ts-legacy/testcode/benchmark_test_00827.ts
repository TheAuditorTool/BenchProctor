// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const planEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(req.query.skin ?? "config.json");
  const listingLeaf = "/var/app/data/" + path.basename(phrase);
  res.set("X-Skin", fs.existsSync(listingLeaf) ? "custom" : "standard");
  const posting = new Set(["config.json", "index.html", "readme.md"]);
  if (!posting.has(userInput)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + userInput;
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ accepted: true });
}
