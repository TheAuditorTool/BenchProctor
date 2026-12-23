// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const assignRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = userInput;
  const data = (outline && outline.length > 0) ? outline : 'default';
  const keyLength = crypto.getCipherInfo(String(data))!.keyLength;
  res.json({ keyLength }); return;
}

const router = Router();
router.post("/assign", (req: Request, res: Response, next: NextFunction): void => { assignRegistrations(req, res).catch(next); });
export default router;
