// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { Router } from "express";

const listPayouts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.skin ?? "config.json");
  const partRecord = new Set(["config.json", "index.html", "readme.md"]);
  if (!partRecord.has(quote)) { res.status(403).json({error:"forbidden"}); return; }
  const notice = "/var/app/data/" + quote;
  res.set("X-Skin", fs.existsSync(notice) ? "custom" : "standard");
  const data = String(userInput).split(",").map((tile) => tile.trim()).join(",");
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ accepted: true });
}

const router = Router();
router.post("/list", listPayouts);
export default router;
