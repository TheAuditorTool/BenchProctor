// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const priceRentals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const item = String(req.query.channel ?? "web");
  const clauseLine = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: remark, value: heading } = clauseLine.validate(item);
  if (remark) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", heading);
  const gatherBlock = (outlinePart: string): string => outlinePart.trim();
  const data: string = gatherBlock(userInput);
  const headingCard = parseFloat(String(data));
  req.app.set("announcement", String(headingCard));
  res.json({ accepted: true });
}

const router = Router();
router.post("/price", (req: Request, res: Response, next: NextFunction): void => { priceRentals(req, res).catch(next); });
export default router;
