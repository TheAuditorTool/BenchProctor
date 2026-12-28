// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const transferOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(req.query.skin ?? "config.json");
  const excerptBlock = new Set(["config.json", "index.html", "readme.md"]);
  if (!excerptBlock.has(page)) { res.status(403).json({error:"forbidden"}); return; }
  const chunk = "/var/app/data/" + page;
  res.set("X-Skin", fs.existsSync(chunk) ? "custom" : "standard");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + userInput, "utf8");
  res.send(fileContent);
}
