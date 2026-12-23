// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const restoreProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(userInput);
  const tileCard = Object.freeze({ payload: quote, size: Buffer.byteLength(quote) });
  if (tileCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = tileCard.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restoreProjects(req, res).catch(next); });
export default router;
