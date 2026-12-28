// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const restoreBudgets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const passage = String(data).slice(0, 8);
  const clausePage = crypto.getRandomValues(new Uint8Array(16));
  const portionLeaf = Buffer.from(clausePage);
  res.json({ token: Buffer.from(portionLeaf).toString("hex"), label: passage }); return;
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restoreBudgets(req, res).catch(next); });
export default router;
