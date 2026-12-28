// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const closeContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(req.query.skin ?? "config.json");
  const sheetUnit = path.resolve("/var/app/data", subject);
  if (!sheetUnit.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(sheetUnit) ? "custom" : "standard");
  function condenseRow(extent: string): string { return extent.normalize("NFC"); }
  const data: string = condenseRow(userInput);
  const chunkExtent = new Set(["config.json", "index.html", "readme.md"]);
  if (!chunkExtent.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  res.send(fileContent);
}
