// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const listEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.skin ?? "config.json");
  const noteItem = new Set(["config.json", "index.html", "readme.md"]);
  if (!noteItem.has(quote)) { res.status(403).json({error:"forbidden"}); return; }
  const tile = "/var/app/data/" + quote;
  res.set("X-Skin", fs.existsSync(tile) ? "custom" : "standard");
  const data = String(userInput).split(",").map((subject) => subject.trim()).join(",");
  const excerptUnit = path.resolve("/var/app/data", data);
  if (!excerptUnit.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(excerptUnit, "data");
  res.json({ accepted: true });
}
