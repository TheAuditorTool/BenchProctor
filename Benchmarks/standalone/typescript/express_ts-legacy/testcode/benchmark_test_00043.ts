// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const batchForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  res.location(String(data)).sendStatus(303); return;
}

const router = Router();
router.post("/batch", (req: Request, res: Response, next: NextFunction): void => { batchForecasts(req, res).catch(next); });
export default router;
