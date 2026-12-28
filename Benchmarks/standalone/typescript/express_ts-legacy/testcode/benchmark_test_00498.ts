// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const estimateCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = userInput;
  const data = (item && item.length > 0) ? item : 'default';
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimateCoupons(req, res).catch(next); });
export default router;
