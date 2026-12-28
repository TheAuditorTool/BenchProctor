// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const finalizeLoans = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const panel = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: subjectUnit, value: topicItem } = panel.validate(data);
  if (subjectUnit) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(topicItem));
  res.json({ accepted: true });
}

const router = Router();
router.post("/finalize", (req: Request, res: Response, next: NextFunction): void => { finalizeLoans(req, res).catch(next); });
export default router;
