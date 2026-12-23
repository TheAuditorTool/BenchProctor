// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reassignAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(userInput);
  const blockColumn = Object.freeze({ payload: panel, size: Buffer.byteLength(panel) });
  if (blockColumn.size > 1048576) { throw new RangeError("payload too large"); }
  const data = blockColumn.payload;
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignAssets(req, res).catch(next); });
export default router;
