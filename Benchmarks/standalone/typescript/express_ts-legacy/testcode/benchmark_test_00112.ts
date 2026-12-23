// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import lodash from "lodash";

const resumeOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const phrase = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...phrase]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/resume", (req: Request, res: Response, next: NextFunction): void => { resumeOrders(req, res).catch(next); });
export default router;
