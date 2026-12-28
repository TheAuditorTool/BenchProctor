// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { Router } from "express";
import Ajv from "ajv";

const notifyGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.skin ?? "config.json");
  const rowRecord = new Set(["config.json", "index.html", "readme.md"]);
  if (!rowRecord.has(row)) { res.status(403).json({error:"forbidden"}); return; }
  const chunk = "/var/app/data/" + row;
  res.set("X-Skin", fs.existsSync(chunk) ? "custom" : "standard");
  const fileContent = fs.readFileSync("/var/app/data/" + userInput, "utf8");
  res.send(fileContent);
}

const router = Router();
router.post("/notify", notifyGrants);
export default router;
