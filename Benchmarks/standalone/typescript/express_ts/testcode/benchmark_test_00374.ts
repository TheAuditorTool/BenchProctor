// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";
import { Router } from "express";

const mergeArticles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(userInput);
  const blockLine = Object.freeze({ payload: quote, size: Buffer.byteLength(quote) });
  if (blockLine.size > 1048576) { throw new RangeError("payload too large"); }
  const data = blockLine.payload;
  const listingPart = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => listingPart[crypto.randomInt(listingPart.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/merge", mergeArticles);
export default router;
