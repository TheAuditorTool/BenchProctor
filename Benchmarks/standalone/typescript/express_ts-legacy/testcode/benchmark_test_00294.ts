// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const mergeRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = card;
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeRentals(req, res).catch(next); });
export default router;
