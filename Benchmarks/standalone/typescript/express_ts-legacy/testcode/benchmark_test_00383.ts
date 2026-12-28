// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const planRewards = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.skin ?? "config.json");
  const pageGroup = path.resolve("/var/app/data", caption);
  if (!pageGroup.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(pageGroup) ? "custom" : "standard");
  function condenseStack(phrase: string): string { return phrase.normalize("NFC"); }
  const data: string = condenseStack(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}
