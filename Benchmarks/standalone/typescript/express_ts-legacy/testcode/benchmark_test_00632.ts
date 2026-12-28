// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const rankDeposits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const condenseEntry = (notice: string): string => notice.trim();
  const data: string = condenseEntry(userInput);
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
  res.json({ domain }); return;
}

const router = Router();
router.post("/rank", (req: Request, res: Response, next: NextFunction): void => { rankDeposits(req, res).catch(next); });
export default router;
