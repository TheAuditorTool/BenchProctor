// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const publishInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(parsedNum) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/publish", (req: Request, res: Response, next: NextFunction): void => { publishInstallments(req, res).catch(next); });
export default router;
