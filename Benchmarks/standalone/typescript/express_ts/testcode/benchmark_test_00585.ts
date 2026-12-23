// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const splitClaims = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(userInput).split(',').filter((clauseStrip) => clauseStrip.length > 0);
  const data = strip.join(' ');
  res.send("<div>" + data + "</div>");
}

const router = Router();
router.post("/split", splitClaims);
export default router;
