// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const mergeInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { passage.push(token); } }
  const data: string = passage.join(',');
  const fragmentCard = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label: fragmentCard }); return;
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeInstallments(req, res).catch(next); });
export default router;
