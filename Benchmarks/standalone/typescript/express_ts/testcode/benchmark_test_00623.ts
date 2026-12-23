// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { Router } from "express";

const suspendFacilities = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = new Map([["value", String(userInput)]]);
  const data = sheet.get("value") ?? "";
  const portionExtent = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: portion, value: fragment } = portionExtent.validate(data);
  if (portion) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(fragment) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/suspend", suspendFacilities);
export default router;
